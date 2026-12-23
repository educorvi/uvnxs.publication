from plone.restapi.interfaces import IExpandableElement
from plone.restapi.services import Service
from uvnxs.publication.content.article import IArticle
from uvnxs.publication.views.common_search import get_text_matches
from zope.component import adapter
from zope.interface import Interface
from zope.interface import implementer


@implementer(IExpandableElement)
@adapter(IArticle, Interface)
class SearchHighlights(object):

    def __init__(self, context, request):
        self.context = context.aq_explicit
        self.request = request

    def __call__(self, expand=False):
        result = {
            'search_highlights': {
                '@id': f'{self.context.absolute_url()}/@search_highlights',
            },
        }
        if not expand:
            return result

        query = self.request.form.get("query", self.request.form.get("SearchableText"))
        query = query.strip() if isinstance(query, str) else ""
        matches = get_text_matches(self.context.SearchableFullText(), query) if query else []
        result["search_highlights"]["matches"] = matches
        return result


class SearchHighlightsGet(Service):

    def reply(self):
        service_factory = SearchHighlights(self.context, self.request)
        return service_factory(expand=True)['search_highlights']
