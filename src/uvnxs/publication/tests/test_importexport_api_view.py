from io import BytesIO
from plone.app.testing import login
from plone.app.testing import setRoles
from plone.app.testing import TEST_USER_ID
from plone.app.testing import TEST_USER_NAME
from plone.app.testing import TEST_USER_PASSWORD
from plone.protect.authenticator import createToken
from plone.testing.zope import Browser
from tempfile import TemporaryFile
from types import SimpleNamespace
from unittest.mock import Mock
from urllib.parse import urlencode
from uvnxs.publication.views import importexport_api_view
from uvnxs.publication.views.importexport_api_view import ImportExportApiView
from uvnxs.publication.views.importexport_api_view import InvalidForm
from zExceptions import Forbidden
from zope.publisher import browser
from ZPublisher.HTTPRequest import FileUpload

import pytest
import transaction


"""
These tests were mostly generated with help of AI assistance.
"""


@pytest.mark.parametrize(
    ("extension", "size", "error"),
    [
        ("xml", 0, "The uploaded file is empty."),
        ("xml", 10, None),
        ("zip", 10, None),
        ("docx", 512 * 1024 * 1024 + 1, "The maximum upload size is 512 MiB."),
    ],
)
def test_upload_size_validation(monkeypatch, extension, size, error):
    monkeypatch.setenv("PYTHONBREAKPOINT", "0")
    client = Mock()
    client.upload_xml.return_value.urls = []
    client.upload_zip.return_value.urls = []
    client.upload_docx.return_value.urls = []
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    monkeypatch.setattr(
        importexport_api_view.jats_importexport_client,
        "UploadApi",
        Mock(return_value=client),
    )
    request = browser.TestRequest()
    view = ImportExportApiView(None, request)
    view.containers = {"/target": None}

    with TemporaryFile() if size >= 64 * 1024 * 1024 else BytesIO() as stream:
        if size:
            if size < 64 * 1024 * 1024:
                stream.write(b"x" * size)
            else:
                stream.seek(size - 1)
                stream.write(b"x")
        stream.seek(0)
        upload = FileUpload(SimpleNamespace(file=stream, headers={}, filename=f"article.{extension}", name="upload"))
        request.form.update(container="/target", format="xml", upload=upload)

        if error is None:
            view._upload()
            method = getattr(client, f"upload_{extension}")
            method.assert_called_once()
            assert len(method.call_args.args[0]) == size
            assert method.call_args.kwargs == {
                "container": "/target",
                "_content_type": "multipart/form-data",
            }
        else:
            with pytest.raises(InvalidForm) as exc_info:
                view._upload()
            assert str(exc_info.value) == error
            client.upload_xml.assert_not_called()
            client.upload_zip.assert_not_called()
            client.upload_docx.assert_not_called()


@pytest.mark.parametrize(
    ("filter_content_types", "allowed_content_types", "offered"),
    [
        (False, (), True),
        (True, ("Article",), True),
        (True, ("Document",), False),
    ],
)
def test_upload_container_respects_type_filter(
    monkeypatch,
    filter_content_types,
    allowed_content_types,
    offered,
):
    folder_type = SimpleNamespace(
        filter_content_types=filter_content_types,
        allowed_content_types=allowed_content_types,
    )
    folder = SimpleNamespace(
        isPrincipiaFolderish=True,
        getTypeInfo=lambda: folder_type,
    )
    brain = SimpleNamespace(getObject=lambda: folder)
    monkeypatch.setattr(importexport_api_view.api.content, "find", lambda **kwargs: [brain])
    monkeypatch.setattr(importexport_api_view.api.content, "get_path", lambda obj, relative=True: "target")

    request = browser.TestRequest()
    view = ImportExportApiView(SimpleNamespace(), request)
    view._has = lambda permission, obj: True

    if offered:
        assert view.containers["target"] == folder
    else:
        assert "target" not in view.containers
        request.form["container"] = "target"
        with pytest.raises(Forbidden):
            view._upload()


def test_upload_container_requires_add_article_permission(monkeypatch):
    folder = SimpleNamespace(isPrincipiaFolderish=True)
    brain = SimpleNamespace(getObject=lambda: folder)
    monkeypatch.setattr(importexport_api_view.api.content, "find", lambda **kwargs: [brain])
    monkeypatch.setattr(importexport_api_view.api.content, "get_path", lambda obj, relative=True: "/target")

    request = browser.TestRequest()
    view = ImportExportApiView(SimpleNamespace(), request)
    view._has = lambda permission, obj: permission != "uvnxs.publication.AddArticle"

    assert view.containers == {}


def test_submitted_preserves_text_fields():
    upload = SimpleNamespace(filename="article.xml")
    request = browser.TestRequest(
        form={
            "article_webcode": "ABC-123",
            "article_path": "/vorschriften/krane",
            "upload": upload,
        }
    )
    view = ImportExportApiView(None, request)

    assert view.submitted == {
        "article_webcode": "ABC-123",
        "article_path": "/vorschriften/krane",
    }


@pytest.mark.parametrize(
    ("filename", "content_type", "expected_format"),
    [
        ("article.ZIP", None, "zip"),
        ("article.docx", None, "docx"),
        ("article.XML", None, "xml"),
        ("article.ocf", None, "zip"),
        ("article.unknown", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "docx"),
    ],
)
def test_upload_detects_supported_format(monkeypatch, filename, content_type, expected_format):
    client = Mock()
    for method in ("upload_zip", "upload_xml", "upload_docx"):
        getattr(client, method).return_value.urls = []
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    monkeypatch.setattr(
        importexport_api_view.jats_importexport_client,
        "UploadApi",
        Mock(return_value=client),
    )
    request = browser.TestRequest()
    view = ImportExportApiView(None, request)
    view.containers = {"/target": None}
    with BytesIO(b"article") as stream:
        upload = FileUpload(
            SimpleNamespace(
                file=stream,
                headers={} if content_type is None else {"content-type": content_type},
                filename=filename,
                name="upload",
            )
        )
        request.form.update(container="/target", upload=upload)
        view._upload()

    getattr(client, f"upload_{expected_format}").assert_called_once()


@pytest.mark.parametrize(
    ("filename", "content_type", "error"),
    [
        ("article.txt", "text/plain", "The uploaded file format is not supported."),
        ("", "application/xml", "Choose a file to upload."),
        ("article.xml", "application/xml", None),
    ],
)
def test_upload_rejects_missing_or_unsupported_file(monkeypatch, filename, content_type, error):
    client = Mock()
    client.upload_xml.return_value.urls = []
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    monkeypatch.setattr(
        importexport_api_view.jats_importexport_client,
        "UploadApi",
        Mock(return_value=client),
    )
    request = browser.TestRequest()
    view = ImportExportApiView(None, request)
    view.containers = {"/target": None}
    if filename:
        stream = BytesIO(b"article")
        upload = FileUpload(
            SimpleNamespace(
                file=stream,
                headers={"content-type": content_type},
                filename=filename,
                name="upload",
            )
        )
    else:
        upload = None
    request.form.update(container="/target", upload=upload)

    if error:
        with pytest.raises(InvalidForm) as exc_info:
            view._upload()
        assert str(exc_info.value) == error
        client.upload_xml.assert_not_called()
    else:
        view._upload()
        client.upload_xml.assert_called_once()


@pytest.mark.parametrize(
    ("article_id", "title", "expected"),
    [
        ("ABC-123", "Ignored title", "ABC_123"),
        ("", "Über einen schönen Titel", "Über_einen_schönen_Titel"),
        ("", "", "Document"),
    ],
)
def test_create_file_name(article_id, title, expected):
    article = SimpleNamespace(article_id=article_id, title=title)

    assert importexport_api_view.create_file_name(article) == expected


@pytest.mark.parametrize(
    ("form", "error"),
    [
        ({}, "Either webcode or path is required."),
        (
            {"article_webcode": "ABC", "article_path": "/article"},
            "Specify either webcode or path, not both.",
        ),
    ],
)
def test_export_requires_exactly_one_identifier(monkeypatch, form, error):
    request = browser.TestRequest(form=form)
    view = ImportExportApiView(None, request)

    with pytest.raises(InvalidForm) as exc_info:
        view._export("export-jats")

    assert str(exc_info.value) == error


def test_export_rejects_ambiguous_webcode(monkeypatch):
    monkeypatch.setattr(
        importexport_api_view.api.content,
        "find",
        Mock(return_value=[SimpleNamespace(), SimpleNamespace()]),
    )
    request = browser.TestRequest(form={"article_webcode": "DUPLICATE"})
    view = ImportExportApiView(SimpleNamespace(), request)

    with pytest.raises(InvalidForm) as exc_info:
        view._export("export-jats")

    assert str(exc_info.value) == "The webcode does identify more than one viewable article."


def test_export_jats_by_webcode(monkeypatch):
    article = SimpleNamespace(article_id="ABC", title="Article")
    brain = SimpleNamespace(getObject=lambda: article)
    monkeypatch.setattr(
        importexport_api_view.api.content,
        "find",
        Mock(return_value=[brain]),
    )
    monkeypatch.setattr(importexport_api_view.api.content, "get_path", Mock(return_value="/target/article"))
    monkeypatch.setattr(ImportExportApiView, "_has", lambda self, permission, obj: True)
    client = Mock()
    client.export_jats_with_http_info.return_value.data.jats = "<article/>"
    monkeypatch.setattr(
        importexport_api_view.jats_importexport_client,
        "ExportApi",
        Mock(return_value=client),
    )
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    request = browser.TestRequest(form={"article_webcode": "ABC"})
    view = ImportExportApiView(SimpleNamespace(), request)

    data = view._export("export-jats")

    assert data == b"<article/>"
    client.export_jats_with_http_info.assert_called_once_with(path="/target/article")
    assert request.response.getHeader("Content-Type") == "application/xml; charset=utf-8"


def test_export_zip_by_path(monkeypatch):
    article = SimpleNamespace(article_id="ABC", title="Article")
    brain = SimpleNamespace(getObject=lambda: article)
    monkeypatch.setattr(
        importexport_api_view.api.content,
        "find",
        Mock(return_value=[brain]),
    )
    monkeypatch.setattr(
        importexport_api_view.api.portal, "get", Mock(return_value=Mock(getId=Mock(return_value="vur-test")))
    )
    monkeypatch.setattr(importexport_api_view.api.content, "get_path", Mock(return_value="/target/article"))
    monkeypatch.setattr(ImportExportApiView, "_has", lambda self, permission, obj: True)
    client = Mock()
    client.export_zip_with_http_info.return_value.data = b"zip-data"
    client.export_zip_with_http_info.return_value.headers = {}
    monkeypatch.setattr(
        importexport_api_view.jats_importexport_client,
        "ExportApi",
        Mock(return_value=client),
    )
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    request = browser.TestRequest(form={"article_path": "/target/article"})
    view = ImportExportApiView(SimpleNamespace(), request)

    data = view._export("export-zip")

    assert data == b"zip-data"
    client.export_zip_with_http_info.assert_called_once_with(path="/target/article")
    assert request.response.getHeader("Content-Type") == "application/zip"


def test_link_related_requires_manage_permission(monkeypatch):
    request = browser.TestRequest()
    view = ImportExportApiView(SimpleNamespace(), request)
    view.can_link_and_clear = False

    with pytest.raises(Forbidden):
        view._link_related()


def test_link_related_updates_articles(monkeypatch):
    client = Mock()
    client.link_related_articles_with_http_info.return_value.data.updated_articles = ["one", "two"]
    monkeypatch.setattr(
        importexport_api_view.jats_importexport_client,
        "ModifyApi",
        Mock(return_value=client),
    )
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    request = browser.TestRequest()
    view = ImportExportApiView(SimpleNamespace(), request)
    view.can_link_and_clear = True

    message = view._link_related()

    client.link_related_articles_with_http_info.assert_called_once_with()
    assert str(message) == "jats_link_count"


@pytest.mark.parametrize(
    ("role", "expected_status"),
    [("Member", 403), ("Editor", 403), ("Manager", 303)],
)
def test_clear_cache_requires_manage_portal(functional, monkeypatch, role, expected_status):
    portal = functional["portal"]
    setRoles(portal, TEST_USER_ID, [role])
    login(portal, TEST_USER_NAME)
    token = createToken()
    transaction.commit()
    client = Mock()
    client.clear_export_cache_with_http_info.return_value.status_code = 200
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    monkeypatch.setattr(
        importexport_api_view.jats_importexport_client,
        "CacheManagementApi",
        Mock(return_value=client),
    )

    test_browser = Browser(functional["app"])
    test_browser.addHeader("Authorization", f"Basic {TEST_USER_NAME}:{TEST_USER_PASSWORD}")
    test_browser.followRedirects = False
    test_browser.raiseHttpErrors = False
    test_browser.post(
        f"{portal.absolute_url()}/@@importexport-api-view",
        urlencode({"operation": "clear-cache", "clear_all": "yes", "_authenticator": token}),
    )

    assert int(test_browser.headers["Status"].split()[0]) == expected_status
    if expected_status == 303:
        client.clear_export_cache_with_http_info.assert_called_once_with(path=None, webcode=None)
    else:
        client.clear_export_cache_with_http_info.assert_not_called()


@pytest.mark.parametrize(
    ("submitted_path", "expected_path"),
    [
        ("vur-test/training/nina/article", "training/nina/article"),
        ("/vur-test/training/nina/article", "training/nina/article"),
        ("training/nina/article", "training/nina/article"),
        ("other/training/nina/article", "other/training/nina/article"),
    ],
)
def test_clear_cache_normalizes_portal_prefix(monkeypatch, submitted_path, expected_path):
    client = Mock()
    client.clear_export_cache_with_http_info.return_value.status_code = 200
    jats_client = importexport_api_view.jats_importexport_client
    monkeypatch.setattr(jats_client, "CacheManagementApi", Mock(return_value=client))
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    monkeypatch.setattr(
        importexport_api_view.api.portal, "get", Mock(return_value=Mock(getId=Mock(return_value="vur-test")))
    )
    request = browser.TestRequest(form={"cache_path": submitted_path})
    view = ImportExportApiView(None, request)
    view.can_link_and_clear = True

    view._clear_cache()
    client.clear_export_cache_with_http_info.assert_called_once_with(path=expected_path, webcode=None)


def test_clear_cache_accepts_hub_response_without_status_check(monkeypatch):
    client = Mock()
    client.clear_export_cache_with_http_info.return_value.status_code = 202
    jats_client = importexport_api_view.jats_importexport_client
    monkeypatch.setattr(jats_client, "CacheManagementApi", Mock(return_value=client))
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    monkeypatch.setattr(
        importexport_api_view.api.portal,
        "get",
        Mock(return_value=Mock(getId=Mock(return_value="vur-test"))),
    )
    request = browser.TestRequest(form={"clear_all": "yes"})
    view = ImportExportApiView(None, request)
    view.can_link_and_clear = True

    message = view._clear_cache()

    client.clear_export_cache_with_http_info.assert_called_once_with(path=None, webcode=None)
    assert str(message) == "The export cache was cleared."


@pytest.mark.parametrize(
    "form",
    [
        {},
        {"cache_path": "/article", "cache_webcode": "ABC"},
        {"cache_path": "/article", "clear_all": "yes"},
        {"cache_webcode": "ABC", "clear_all": "yes"},
    ],
)
def test_clear_cache_requires_one_selector(monkeypatch, form):
    monkeypatch.setattr(
        importexport_api_view.api.portal,
        "get",
        Mock(return_value=Mock(getId=Mock(return_value="vur-test"))),
    )
    request = browser.TestRequest(form=form)
    view = ImportExportApiView(None, request)
    view.can_link_and_clear = True

    with pytest.raises(InvalidForm):
        view._clear_cache()


def test_clear_cache_rejects_ambiguous_webcode(monkeypatch):
    client = Mock()
    client.clear_export_cache_with_http_info.side_effect = importexport_api_view.jats_importexport_client.ApiException(
        status=409
    )
    jats_client = importexport_api_view.jats_importexport_client
    monkeypatch.setattr(jats_client, "CacheManagementApi", Mock(return_value=client))
    monkeypatch.setattr(importexport_api_view, "get_api_client", Mock())
    monkeypatch.setattr(
        importexport_api_view.api.portal,
        "get",
        Mock(return_value=Mock(getId=Mock(return_value="vur-test"))),
    )
    request = browser.TestRequest(form={"cache_webcode": "ABC"})
    view = ImportExportApiView(None, request)
    view.can_link_and_clear = True

    with pytest.raises(InvalidForm) as exc_info:
        view._clear_cache()

    assert "more than one article" in str(exc_info.value)
