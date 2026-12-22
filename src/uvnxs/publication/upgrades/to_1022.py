from plone import api


SEARCH_EXCLUSIONS = "plone.types_not_searched"
PUBLICATION_EXCLUSIONS = (
    "Appendix",
    "AppendixGroup",
    "Section",
    "Back",
    "Body",
    "VurLandingPage",
    "Glossary",
    "RefList",
    "ArticleMedia",
)


def update_search_exclusions(context):
    """Update the search exclusions after the publication types have changed."""
    portal_types = api.portal.get_tool("portal_types")
    valid_types = set(portal_types.listContentTypes()) - {"EasySection", "Front"}
    current = api.portal.get_registry_record(SEARCH_EXCLUSIONS)
    exclusions = tuple(
        portal_type
        for portal_type in dict.fromkeys((*current, *PUBLICATION_EXCLUSIONS))
        if portal_type in valid_types
    )
    if exclusions != current:
        api.portal.set_registry_record(SEARCH_EXCLUSIONS, exclusions)
