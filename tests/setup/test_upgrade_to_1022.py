from plone import api
from plone.dexterity.fti import DexterityFTI


def test_upgrade_to_1022_updates_search_exclusions(portal):
    profile = "uvnxs.publication:default"
    setting = "plone.types_not_searched"
    setup = portal.portal_setup
    types = portal.portal_types

    types._setObject("EasySection", DexterityFTI("EasySection"))
    types._setObject("Front", DexterityFTI("Front"))
    api.portal.set_registry_record(setting, ("Document", "EasySection", "Front", "Body"))
    types._delObject("EasySection")
    setup.setLastVersionForProfile(profile, "1021")

    setup.upgradeProfile(profile, dest="1022")

    assert setup.getLastVersionForProfile(profile) == ("1022",)
    assert api.portal.get_registry_record(setting) == (
        "Document",
        "Body",
        "Appendix",
        "AppendixGroup",
        "Section",
        "Back",
        "VurLandingPage",
        "Glossary",
        "RefList",
        "ArticleMedia",
    )
