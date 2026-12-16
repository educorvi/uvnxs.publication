"""Event subscribers for uvnxs.publication content types."""

from __future__ import annotations

from .content.article import IArticle
from .views.common import get_api_client
from Acquisition import aq_parent
from DateTime import DateTime
from plone import api
from plone.api.exc import InvalidParameterError
from plone.app.versioningbehavior.utils import get_change_note
from plone.rest.interfaces import IAPIRequest
from uvnxs.publication import logger
from z3c.relationfield.interfaces import IRelationBrokenEvent
from zope.globalrequest import getRequest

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


def _clear_export_cache_after_commit(status, path):
    if not status:
        return
    try:
        api_instance = jats_importexport_client.CacheManagementApi(get_api_client())
        api_instance.clear_export_cache(path=path)
    except Exception as e:
        logger.error(f"Error clearing export cache for {path}: {e}")


def article_ancestor_change_handler(obj, event):
    """
    Event handler to clear the export cache and update the modified date for the 'Article' ancestor of a modified object
    """
    request = getRequest()

    suppress_invalidation = (
        request is not None
        and IAPIRequest.providedBy(request)
        and request.getHeader("X-UVNXS-Suppress-Cache-Invalidation") == "1"
    )

    current_obj = obj
    while current_obj is not None:
        if IArticle.providedBy(current_obj):
            # clear the export cache for the Article ancestor if not suppressed
            if not suppress_invalidation or IRelationBrokenEvent.providedBy(event):
                try:
                    path = api.content.get_path(current_obj, relative=True)
                except InvalidParameterError as exc:
                    if not IRelationBrokenEvent.providedBy(event):
                        logger.error(f"Invalid parameter for path of {current_obj}: {exc}")
                        return
                    else:
                        logger.warning(f"Relation broken for {current_obj}: {exc}")
                        return
                transaction.get().addAfterCommitHook(
                    _clear_export_cache_after_commit,
                    args=(path,),
                )
            # update the modified date for the Article ancestor
            current_obj.setModificationDate(DateTime())
            current_obj.reindexObject(idxs=["modified"])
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
