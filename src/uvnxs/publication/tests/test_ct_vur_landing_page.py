from plone import api
from plone.app.contentlisting.interfaces import IContentListingObject
from plone.app.testing import setRoles
from plone.app.testing import TEST_USER_ID
from plone.base.interfaces.controlpanel import ITypesSchema
from plone.dexterity.interfaces import IDexterityFTI
from plone.registry.interfaces import IRegistry
from uvnxs.publication.content.vur_landing_page import IVurLandingPage
from uvnxs.publication.testing import INTEGRATION_TESTING
from uvnxs.publication.views.common_search import get_document_for_article
from uvnxs.publication.views.common_search import get_documents
from zope.component import createObject
from zope.component import getUtility
from zope.component import queryUtility

import unittest


class VurLandingPageIntegrationTest(unittest.TestCase):
    layer = INTEGRATION_TESTING

    def setUp(self):
        """Custom shared utility setup for tests."""
        self.portal = self.layer["portal"]
        setRoles(self.portal, TEST_USER_ID, ["Manager"])
        self.parent = self.portal

    def test_ct_vur_landing_page_schema(self):
        fti = queryUtility(IDexterityFTI, name="VurLandingPage")
        schema = fti.lookupSchema()
        self.assertEqual(IVurLandingPage, schema)

    def test_ct_vur_landing_page_fti(self):
        fti = queryUtility(IDexterityFTI, name="VurLandingPage")
        self.assertTrue(fti)

    def test_ct_vur_landing_page_default_view(self):
        fti = queryUtility(IDexterityFTI, name="VurLandingPage")
        self.assertEqual("vur-landing-page", fti.default_view)
        self.assertEqual("vur-landing-page", fti.immediate_view)
        self.assertEqual(("vur-landing-page",), fti.view_methods)

    def test_get_documents_serializes_articles_from_folder_listing(self):
        folder = api.content.create(container=self.portal, type="Folder", title="Rubrik")
        article = api.content.create(
            container=folder,
            type="Article",
            title="Article title",
            article_id="123",
        )
        api.content.create(container=folder, type="Document", title="Other content")

        documents = get_documents([folder])

        self.assertEqual(len(documents), 1)
        self.assertEqual(documents[0]["article_id"], "123")
        self.assertEqual(documents[0]["title"], article.title)
        self.assertEqual(documents[0]["url"], article.absolute_url())
        self.assertEqual(documents[0]["uid"], api.content.get_uuid(obj=article))

        (brain,) = self.portal.portal_catalog(UID=documents[0]["uid"])
        self.assertEqual(documents[0], get_document_for_article(IContentListingObject(brain)))

    def test_ct_vur_landing_page_selectable_as_default(self):
        registry = getUtility(IRegistry)
        types_settings = registry.forInterface(ITypesSchema, prefix="plone")
        self.assertIn("VurLandingPage", types_settings.default_page_types)

    def test_ct_vur_landing_page_factory(self):
        fti = queryUtility(IDexterityFTI, name="VurLandingPage")
        factory = fti.factory
        obj = createObject(factory)

        self.assertTrue(
            IVurLandingPage.providedBy(obj),
            f"IVurLandingPage not provided by {obj}!",
        )

    def test_ct_vur_landing_page_adding(self):
        setRoles(self.portal, TEST_USER_ID, ["Contributor"])
        obj = api.content.create(
            container=self.portal,
            type="VurLandingPage",
            id="vur_landing_page",
        )

        self.assertTrue(
            IVurLandingPage.providedBy(obj),
            f"IVurLandingPage not provided by {obj.id}!",
        )

        parent = obj.__parent__
        self.assertIn("vur_landing_page", parent.objectIds())

        # check that deleting the object works too
        api.content.delete(obj=obj)
        self.assertNotIn("vur_landing_page", parent.objectIds())

    def test_ct_vur_landing_page_globally_addable(self):
        setRoles(self.portal, TEST_USER_ID, ["Contributor"])
        fti = queryUtility(IDexterityFTI, name="VurLandingPage")
        self.assertTrue(fti.global_allow, f"{fti.id} is not globally addable!")

    def test_ct_vur_landing_page_filter_content_type_false(self):
        setRoles(self.portal, TEST_USER_ID, ["Contributor"])
        fti = queryUtility(IDexterityFTI, name="VurLandingPage")
        portal_types = self.portal.portal_types
        parent_id = portal_types.constructContent(
            fti.id,
            self.portal,
            "vur_landing_page_id",
            title="VurLandingPage container",
        )
        self.parent = self.portal[parent_id]
        obj = api.content.create(
            container=self.parent,
            type="Document",
            title="My Content",
        )
        self.assertTrue(obj, f"Cannot add {obj.id} to {fti.id} container!")
