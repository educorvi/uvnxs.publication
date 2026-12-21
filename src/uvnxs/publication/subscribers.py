"""Event subscribers for uvnxs.publication content types."""

from __future__ import annotations

from .content.article import IArticle
from .content.article_media import IArticleMedia
from .content.common import IArticleChild
from .views.common import get_api_client
from Acquisition import aq_parent
from DateTime import DateTime
from plone import api
from plone.api.exc import InvalidParameterError
from plone.app.versioningbehavior.utils import get_change_note
from plone.rest.interfaces import IAPIRequest
from uvnxs.publication import logger
from z3c.relationfield.interfaces import IRelationBrokenEvent
from zope.event import notify
from zope.globalrequest import getRequest
from zope.lifecycleevent import Attributes
from zope.lifecycleevent import ObjectModifiedEvent

import jats_importexport_client
import transaction


def create_body_in_article(article, event):
    """Create body in the article when it is added."""

    if getattr(article, "portal_type", None) != "Article":
        return

    # Skip Body creation for plone.restapi requests.
    request = getRequest()
    if request is not None and IAPIRequest.providedBy(request):
        return

    body = None
    body_type = "Body"
    title = "Textkörper"
    id_field = "textkoerper"

    # Create Body objects if they don't exist
    if not any(getattr(item, "portal_type", None) == body_type for item in article.objectValues()):
        body = api.content.create(
            container=article,
            type=body_type,
            title=title,
            id=id_field,
        )

    if body is not None and request is not None:
        request.response.redirect(f"{body.absolute_url()}")


def recreate_hidden_fields_on_delete(article, event):
    """Recreate hidden related articles and translations fields on delete of a referenced article."""

    if getattr(article, "portal_type", None) != "Article":
        return

    webcode = getattr(article, "webcode", None)
    if not webcode:
        return

    related_items_sources = api.relation.get(target=article, relationship="relatedItems")
    related_items_translations_sources = api.relation.get(target=article, relationship="related_items_translations")

    def recreate_hidden_field(sources, fieldname):
        for source in sources:
            source_obj = source.from_object
            try:
                field_value = getattr(source_obj, fieldname)
                if not field_value:
                    setattr(source_obj, fieldname, [webcode])
                    source_obj.reindexObject()
                elif webcode not in field_value:
                    field_value.append(webcode)
                    setattr(source_obj, fieldname, field_value)
                    source_obj.reindexObject()
            except AttributeError:
                logger.error(f"Source object {source_obj} does not have field {fieldname}")
            except Exception as e:
                logger.error(f"Error processing source object {source_obj} for field {fieldname}: {e}")

    recreate_hidden_field(related_items_sources, "related_articles")
    recreate_hidden_field(related_items_translations_sources, "related_articles_translations")


def _clear_export_cache_before_commit(path):
    """
    Clear the export cache immediately before transaction commit.
    Usage: transaction.get().addBeforeCommitHook(_clear_export_cache_before_commit, args=(path,))
    """
    try:
        api_instance = jats_importexport_client.CacheManagementApi(get_api_client())
        api_instance.clear_export_cache(path=path)
    except Exception as e:
        logger.error(f"Error clearing export cache before commit for {path}: {e}")


def _clear_export_cache_after_commit(status, path):
    """
    Clear the export cache after a successful transaction commit.

    Usage: transaction.get().addAfterCommitHook(_clear_export_cache_after_commit, args=(path,))
    """
    if not status:
        return
    try:
        api_instance = jats_importexport_client.CacheManagementApi(get_api_client())
        api_instance.clear_export_cache(path=path)
    except Exception as e:
        logger.error(f"Error clearing export cache for {path}: {e}")


def _get_path(article, event) -> str | None:
    try:
        path = api.content.get_path(article, relative=True)
    except InvalidParameterError as exc:
        if not IRelationBrokenEvent.providedBy(event):
            logger.error(f"Invalid parameter for path of {article}: {exc}")
            return None
        else:
            logger.warning(f"Relation broken for {article}: {exc}")
            return None
    return path


def clear_export_cache(article, event):
    # Skip invalidation for API requests that explicitly suppress cache clearing
    request = getRequest()
    suppress_invalidation = (
        request is not None
        and IAPIRequest.providedBy(request)
        and request.getHeader("X-UVNXS-Suppress-Cache-Invalidation") == "1"
    )
    if suppress_invalidation:
        return

    path = _get_path(article, event)
    if path is None:
        return

    # Child changes are already handled by propagate_modification_to_article(),
    # which registers an after-commit for cache invalidation before notifying the synthetic Article event.
    # any subsequent after-commit hooks from article handlers act on an empty cache
    if not getattr(event, "cache_already_cleared", False):
        # after-commit-hook is correct to avoid race conditions, before-commit-hook is only needed for vectorindexer
        # (which also registers after-commit-hooks which need to run after cache clearing, but after-commit-hook order
        # is not guaranteed if all hooks are registered by article modified handlers (which do not run in deterministic order))
        transaction.get().addBeforeCommitHook(
            _clear_export_cache_before_commit,
            args=(path,),
        )

        transaction.get().addAfterCommitHook(
            _clear_export_cache_after_commit,
            args=(path,),
        )
    return


def propagate_to_article_if_article_media_child(obj, event):
    parent = aq_parent(obj)
    if parent is not None and IArticleMedia.providedBy(parent):
        propagate_modification_to_article(parent, event)


def propagate_modification_to_article(obj, event):
    """
    Update the modified date of the ancestor Article and notify subscribers

    The notification triggers Article modification handling
    """
    # Skip propagation for API requests that explicitly suppress cache invalidation
    request = getRequest()
    suppress_invalidation = (
        request is not None
        and IAPIRequest.providedBy(request)
        and request.getHeader("X-UVNXS-Suppress-Cache-Invalidation") == "1"
    )
    if suppress_invalidation:
        return

    current_obj = obj
    while current_obj is not None:
        if IArticle.providedBy(current_obj):
            # update the modified date for the Article ancestor
            current_obj.setModificationDate(DateTime())
            current_obj.reindexObject(idxs=["modified"])

            path = _get_path(current_obj, event)
            if path is None:
                return
            transaction.get().addAfterCommitHook(
                _clear_export_cache_after_commit,
                args=(path,),
            )
            # Notify that the ancestor Article has been modified, triggering subscribers
            synthetic_event = ObjectModifiedEvent(current_obj, Attributes(IArticle, "*"))
            synthetic_event.cache_already_cleared = True
            notify(synthetic_event)

            return
        elif not IArticleChild.providedBy(current_obj):
            logger.warning(f"Subscriber received an object that is not an Article child: {current_obj}")
            return

        # Traverse up the acquisition chain
        current_obj = aq_parent(current_obj)


def save_jats_and_html_on_version(obj, event):
    """
    Event handler to save JATS and HTML representations of an Article
    when it is versioned.
    """
    if not IArticle.providedBy(obj):
        return

    request = getRequest()
    if request:
        changeNote = get_change_note(request, None)
        if not changeNote:
            return

        obj.html_content_rev = api.content.get_view("jats-html-raw", obj)()
        obj.jats_content_rev = api.content.get_view("jats-view", obj)()
