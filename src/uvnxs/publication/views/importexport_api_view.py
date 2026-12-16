from AccessControl import getSecurityManager
from functools import cached_property
from pathlib import PurePath
from plone import api
from plone.protect import CheckAuthenticator
from Products.Five.browser import BrowserView
from typing import ClassVar
from urllib.parse import quote
from urllib3.exceptions import HTTPError
from uvnxs.publication import _
from uvnxs.publication import logger
from uvnxs.publication.views.common import get_api_client
from zExceptions import Forbidden
from ZPublisher.HTTPRequest import FileUpload

import jats_importexport_client
import os


VIEW = "View"
ADD = "Add portal content"
ADD_ARTICLE = "uvnxs.publication.AddArticle"
MODIFY = "Modify portal content"
MANAGE = "Manage portal"
MAX_UPLOAD_SIZE = 512 * 1024 * 1024


class InvalidForm(ValueError):
    """Invalid import/export form parameters."""


def create_file_name(article):
    name = article.article_id or article.title or ""
    base_name = "".join(character if character.isalnum() else "_" for character in name)
    return base_name or _("Document")


class ImportExportApiView(BrowserView):
    UPLOAD_FORMATS: ClassVar[dict[str, tuple[str, tuple[str, ...], str]]] = {
        "zip": (_(".ocf / .zip (Archive)"), (".ocf", ".zip"), "application/zip"),
        "docx": (
            _(".docx (Word)"),
            (".docx",),
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ),
        "xml": (_(".xml (JATS)"), (".xml",), "application/xml"),
    }
    upload_accept = ",".join(extension for _, extensions, _ in UPLOAD_FORMATS.values() for extension in extensions)

    @property
    def upload_format_options(self):
        return [{"value": value, "label": label} for value, (label, _, _) in self.UPLOAD_FORMATS.items()]

    @property
    def submitted(self):
        return {name: value for name, value in self.request.form.items() if isinstance(value, str)}

    def __call__(self):
        self.request.response.setHeader("Cache-Control", "private, no-store")
        if api.user.is_anonymous():
            raise Forbidden()

        self.error = None
        if self.request.get("REQUEST_METHOD") == "POST":
            CheckAuthenticator(self.request)
            action = ""
            try:
                action = self._read_text_field_from_form("operation")
                if action == "upload":
                    message = self._upload()
                elif action in ("export-jats", "export-zip"):
                    return self._export(action)
                elif action == "link-related":
                    message = self._link_related()
                elif action == "clear-cache":
                    message = self._clear_cache()
                else:
                    raise InvalidForm(_("Choose a valid operation."))
            except InvalidForm as exc:
                self.request.response.setStatus(400)
                self.error = exc.args[0]
            except (jats_importexport_client.ApiException, HTTPError) as exc:
                logger.warning(
                    "JATS operation %s failed (%s, status=%s)",
                    action,
                    type(exc).__name__,
                    getattr(exc, "status", None),
                )
                self.request.response.setStatus(502)
                self.error = _("The JATS service could not complete the request.")
            else:
                api.portal.show_message(message, self.request)
                return self.request.response.redirect(self.url, status=303)

        return self.index()

    @property
    def url(self):
        return f"{self.context.absolute_url()}/@@{self.__name__}"

    @staticmethod
    def _has(permission, obj):
        return bool(getSecurityManager().checkPermission(permission, obj))

    def _read_text_field_from_form(self, form_field):
        value = self.request.form.get(form_field, "")
        if not isinstance(value, str):
            raise InvalidForm(_("Invalid form field."))
        return value.strip()

    ####### Upload ########

    @cached_property
    def containers(self):
        """
        Return a dictionary of folders that the user can view and add objects to, sorted by path.
        """
        candidates = api.content.find(context=self.context, portal_type="Folder")
        candidates = [
            obj.getObject()
            for obj in candidates
            if obj is not None
            and getattr(obj.getObject(), "isPrincipiaFolderish", False)
            and self._has(VIEW, obj.getObject())
            and self._has(ADD, obj.getObject())
            and self._has(ADD_ARTICLE, obj.getObject())
        ]
        return dict(sorted((api.content.get_path(obj, relative=True) or "/", obj) for obj in candidates))

    def _upload(self):
        container = self._read_text_field_from_form("container")
        if container not in self.containers:
            raise Forbidden()

        # check if a file was uploaded
        upload = self.request.form.get("upload")
        if not isinstance(upload, FileUpload) or not upload.filename:
            raise InvalidForm(_("Choose a file to upload."))

        # check the file format, first extension, then MIME type
        file_extension = PurePath(upload.filename).suffix.lower()
        file_type = upload.headers.get("content-type")
        upload_format = None
        for key, value in self.UPLOAD_FORMATS.items():
            _name, extensions, _mimetype = value
            if file_extension in extensions:
                upload_format = key
                break
        if upload_format is None:
            for key, value in self.UPLOAD_FORMATS.items():
                _name, _extensions, mimetype = value
                if file_type == mimetype:
                    upload_format = key
                    break
        if upload_format is None:
            raise InvalidForm(_("The uploaded file format is not supported."))

        # check the file size
        position = upload.file.tell()
        try:
            data_size = upload.file.seek(
                0, os.SEEK_END
            )  # Move to the end of the file to get its size (os.SEEK_END = 2)
        finally:
            upload.file.seek(position)  # Restore the file pointer to its original position
        if data_size == 0:
            raise InvalidForm(_("The uploaded file is empty."))
        if data_size > MAX_UPLOAD_SIZE:
            raise InvalidForm(_("The maximum upload size is 512 MiB."))

        # upload the file to the server
        file_data = upload.file.read()
        path = quote(container, safe="/")
        client = jats_importexport_client.UploadApi(get_api_client())
        if upload_format == "zip":
            result = client.upload_zip(file_data, container=path, _content_type="multipart/form-data")
        elif upload_format == "xml":
            result = client.upload_xml(file_data, container=path, _content_type="multipart/form-data")
        else:
            result = client.upload_docx(file_data, container=path, _content_type="multipart/form-data")
        return _(
            "jats_import_count_message",
            default="Imported ${count} article(s).",
            mapping={"count": len(result.urls)},
        )

    def _export(self, action):
        webcode = self._read_text_field_from_form("article_webcode")
        path = self._read_text_field_from_form("article_path")
        if webcode and path:
            raise InvalidForm(_("Specify either webcode or path, not both."))
        if not webcode and not path:
            raise InvalidForm(_("Either webcode or path is required."))

        matches = []
        if webcode:
            matches = api.content.find(context=self.context, portal_type="Article", webcode=webcode)
        else:
            # Add portal name to the path if it's missing
            portal_name = api.portal.get().getId()
            path = path.lstrip("/")
            if not path.startswith(portal_name):
                path = f"{portal_name}/{path}"
            matches = api.content.find(portal_type="Article", path=path)
        if len(matches) > 1:
            raise InvalidForm(_("The webcode does identify more than one viewable article."))
        if len(matches) == 0:
            raise InvalidForm(_("The webcode or path does not identify any viewable article."))
        article = matches[0].getObject()
        if not self._has(VIEW, article):
            raise Forbidden()
        path = api.content.get_path(obj=article, relative=True)  # path without portal name

        client = jats_importexport_client.ExportApi(get_api_client())
        path = quote(path, safe="/")
        try:
            if action == "export-jats":
                response = client.export_jats_with_http_info(path=path)
                data = response.data.jats.encode("utf-8")
                content_type, filename = "application/xml; charset=utf-8", create_file_name(article) + ".xml"
            elif action == "export-zip":
                response = client.export_zip_with_http_info(path=path)
                data = response.data
                filename = getattr(response, "headers", {}).get(
                    "Content-Disposition", create_file_name(article) + ".zip"
                )
                content_type, filename = "application/zip", filename
            else:
                raise InvalidForm(_("Invalid export action."))
        except jats_importexport_client.ApiException as e:
            raise InvalidForm(_("Export failed")) from e

        if not data:
            raise InvalidForm(_("No data returned from export."))

        response = self.request.response
        response.setHeader("Content-Type", content_type)
        response.setHeader("Content-Disposition", f'attachment; filename="{filename}"')
        response.setHeader("X-Content-Type-Options", "nosniff")
        return data

    @cached_property
    def can_link_and_clear(self):
        return self._has(MANAGE, self.context)

    def _link_related(self):
        if not self.can_link_and_clear:
            raise Forbidden()
        client = jats_importexport_client.ModifyApi(get_api_client())
        try:
            response = client.link_related_articles_with_http_info()

            return _(
                "jats_link_count",
                default="Updated related links for ${count} article(s).",
                mapping={"count": len(response.data.updated_articles)},
            )
        except jats_importexport_client.ApiException as e:
            raise InvalidForm(_("Failed to link related articles.")) from e

    def _clear_cache(self):
        if not self.can_link_and_clear:
            raise Forbidden()
        path = self._read_text_field_from_form("cache_path")
        path = path.lstrip("/")
        if path.startswith(api.portal.get().getId()):
            path = path[len(api.portal.get().getId()) + 1 :]
        webcode = self._read_text_field_from_form("cache_webcode")
        clear_all = self._read_text_field_from_form("clear_all") == "yes"
        if sum((bool(path), bool(webcode), clear_all)) != 1:
            raise InvalidForm(
                _("Enter a path or webcode, or select Clear all entries. Do not select more than one option.")
            )
        client = jats_importexport_client.CacheManagementApi(get_api_client())
        try:
            client.clear_export_cache_with_http_info(path=path or None, webcode=webcode or None)
        except jats_importexport_client.ApiException as e:
            if e.status == 409 and webcode is not None:
                raise InvalidForm(
                    _("The cache could not be cleared because more than one article matches the provided webcode.")
                ) from e
            raise

        return _("The export cache was cleared.")
