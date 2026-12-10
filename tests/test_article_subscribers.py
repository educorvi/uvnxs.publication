from plone import api
from unittest.mock import Mock
from uvnxs.publication import subscribers
from z3c.relationfield.relation import RelationValue
from zope.component import getUtility
from zope.event import notify
from zope.intid.interfaces import IIntIds
from zope.lifecycleevent import ObjectModifiedEvent

import pytest


@pytest.mark.parametrize("source_survives", [False, True])
def test_delete_article_with_incoming_relation(portal, monkeypatch, source_survives):
    cache = Mock()
    monkeypatch.setattr(subscribers, "get_api_client", Mock())
    monkeypatch.setattr(subscribers.jats_importexport_client, "CacheManagementApi", Mock(return_value=cache))

    with api.env.adopt_roles(["Manager"]):
        target = api.content.create(container=portal, type="Article", id="target", title="Target", xml_lang="de")
        source = (
            api.content.create(container=portal, type="Article", id="source", title="Source", xml_lang="de")
            if source_survives
            else target
        )
        intids = getUtility(IIntIds)
        relation = RelationValue(intids.getId(target))
        source.related_items_translations = [relation]
        notify(ObjectModifiedEvent(source))
        cache.reset_mock()

        portal.manage_delObjects(["target"])

        assert "target" not in portal.objectIds()
        if source_survives:
            assert source.related_items_translations[0].isBroken()
            cache.clear_export_cache.assert_called_with(path="source")
        else:
            cache.clear_export_cache.assert_not_called()
