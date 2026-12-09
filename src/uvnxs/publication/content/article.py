from plone.app.dexterity import textindexer
from plone.app.z3cform.widgets.contentbrowser import ContentBrowserFieldWidget
from plone.autoform import directives as form
from plone.dexterity.content import Container
from plone.supermodel import model
from uvnxs.publication import _
from uvnxs.publication.widgets.xml_editor import XmlEditorFieldWidget
from z3c.relationfield.schema import RelationChoice
from z3c.relationfield.schema import RelationList
from zope import schema
from zope.interface import implementer
from zope.schema.vocabulary import SimpleTerm
from zope.schema.vocabulary import SimpleVocabulary

import re


_TAG_REGEX = re.compile(r"<[^>]+>")

_ARTICLE = "Article"
_BODY = "Body"
_BACK = "Back"
_APPENDIX_GROUP = "AppendixGroup"
_APPENDIX = "Appendix"
_SECTION = "Section"
_GLOSSARY = "Glossary"
_REF_LIST = "RefList"

_TYPES_WITH_TITLE = [_ARTICLE, _BODY, _BACK, _APPENDIX_GROUP, _APPENDIX, _SECTION, _GLOSSARY, _REF_LIST]
_TYPES_WITH_CONTENT_RAW = [_APPENDIX_GROUP, _APPENDIX, _SECTION, _GLOSSARY, _REF_LIST]
_TYPES_WITH_CHILDREN = [_ARTICLE, _BODY, _BACK, _APPENDIX_GROUP, _APPENDIX, _SECTION]


def _collect_text_values(obj):  # noqa: C901
    """Collect text values from the given object for full-text indexing.

    This function recursively collects text from the object's title, raw content,
    and child objects based on the object's portal type.
    """
    values = []
    if not obj:
        return values

    portal_type = obj.portal_type

    if portal_type in _TYPES_WITH_TITLE:
        values.append(obj.title)

    if obj.portal_type == _ARTICLE:
        values.extend([
            obj.journal_id,
            obj.journal_title,
            obj.journal_subtitle,
            obj.article_id,
            obj.abstract_short_title,
            obj.abstract_short,
            obj.abstract_summary_title,
            obj.abstract_summary,
        ])
        for subtitle in obj.article_subtitle or []:
            if subtitle:
                values.append(subtitle)
        for subject in obj.subject or ():
            if subject:
                values.append(subject)

    if portal_type in _TYPES_WITH_CONTENT_RAW and obj.content_raw:
        text_content = _TAG_REGEX.sub(" ", obj.content_raw)
        values.append(text_content)

    if portal_type in _TYPES_WITH_CHILDREN:
        for child in obj.objectValues():
            values.extend(_collect_text_values(child))

    return values


journal_title_values = [
    ("dguv-vorschrift", "DGUV Vorschrift"),
    ("dguv-information", "DGUV Information"),
    ("dguv-regel", "DGUV Regel"),
    ("dguv-grundsatz", "DGUV Grundsatz"),
    ("fachbereich-aktuell", "Fachbereich AKTUELL"),
]
journal_title_terms = [SimpleTerm(value=pair[0], token=pair[0], title=pair[1]) for pair in journal_title_values]
journal_title_vocabulary = SimpleVocabulary(journal_title_terms)

journal_subtitle_values = [
    ("durchfuehrungsanweisung", "Durchführungsanweisung"),
    ("unfallverhuetungsvorschrift", "Unfallverhütungsvorschrift"),
    ("konkretisierende-regel", "Konkretisierende Regel"),
    ("branchenregel", "Branchenregel"),
]
journal_subtitle_terms = [SimpleTerm(value=pair[0], token=pair[0], title=pair[1]) for pair in journal_subtitle_values]
journal_subtitle_vocabulary = SimpleVocabulary(journal_subtitle_terms)


class IArticle(model.Schema):
    """Marker interface and Dexterity Python Schema for Article"""

    # --- Title and Language ---

    title = schema.TextLine(
        title=_("Title"),
        description=_(
            "The title of the article. Besides being the main heading, it is used to generate a unique ID (once upon creation). [JATS XML: article-meta/title-group/article-title]"  # noqa: E501
        ),
        required=True,
    )

    xml_lang = schema.TextLine(
        title=_("Language"),
        description=_(
            "Language code of the article (as specified by ISO 639-1, e.g., 'de' or 'en'). [JATS XML: xml:lang attribute of the article element]"  # noqa: E501
        ),
        required=True,
        default="de",
    )

    # --- Journal Metadata (journal-meta) ---

    model.fieldset(
        "journal_meta",
        label=_("General Metadata"),
        fields=[
            "journal_id",
            "journal_title",
            "journal_subtitle",
            "issn",
            "publisher_name",
            "publisher_institution",
            "publisher_addr_line",
            "publisher_postal_code",
            "publisher_city",
            "publisher_phone",
            "publisher_email",
            "publisher_uri",
        ],
    )

    journal_id = schema.TextLine(
        title=_("Journal ID"),
        description=_("Empty Element [JATS XML: journal-meta/journal-id]"),
        required=False,
    )
    form.omitted("journal_id")

    # TODO migration?
    # journal_title = schema.Choice(
    journal_title = schema.TextLine(
        title=_("Journal Title"),
        description=_("[JATS XML: journal-meta/journal-title-group/journal-title]"),
        # vocabulary=journal_title_vocabulary,
        required=False,
    )

    # journal_subtitle = schema.Choice(
    journal_subtitle = schema.TextLine(
        title=_("Journal Subtitle"),
        description=_("[JATS XML: journal-meta/journal-title-group/journal-subtitle]"),
        # vocabulary=journal_subtitle_vocabulary,
        required=False,
    )

    issn = schema.TextLine(
        title=_("ISSN"),
        description=_("Empty Element [JATS XML: journal-meta/issn]"),
        required=False,
    )
    form.omitted("issn")

    publisher_name = schema.TextLine(
        title=_("Publisher Name"),
        description=_("[JATS XML: journal-meta/publisher/publisher-name]"),
        required=False,
    )

    publisher_institution = schema.TextLine(
        title=_("Publisher Institution"),
        description=_("[JATS XML: journal-meta/publisher/publisher-loc/institution]"),
        required=False,
    )

    publisher_addr_line = schema.TextLine(
        title=_("Publisher Address"),
        description=_("[JATS XML: journal-meta/publisher/publisher-loc/addr-line]"),
        required=False,
    )

    publisher_postal_code = schema.TextLine(
        title=_("Publisher Postal Code"),
        description=_("[JATS XML: journal-meta/publisher/publisher-loc/postal-code]"),
        required=False,
    )

    publisher_city = schema.TextLine(
        title=_("Publisher City"),
        description=_("[JATS XML: journal-meta/publisher/publisher-loc/city]"),
        required=False,
    )

    publisher_phone = schema.TextLine(
        title=_("Publisher Phone"),
        description=_("[JATS XML: journal-meta/publisher/publisher-loc/phone]"),
        required=False,
    )

    publisher_email = schema.TextLine(
        title=_("Publisher Email"),
        description=_("[JATS XML: journal-meta/publisher/publisher-loc/email]"),
        required=False,
    )

    publisher_uri = schema.TextLine(
        title=_("Publisher URI"),
        description=_("[JATS XML: journal-meta/publisher/publisher-loc/uri]"),
        required=False,
    )

    # --- Article Metadata (article-meta) ---

    model.fieldset(
        "article_meta",
        label=_("Article Metadata"),
        fields=[
            "article_id",
            "article_subtitle",
            "author_surname",
            "co_author_surname",
            "co_author_aff",
            "self_uri",
            "article_categories",
            "related_articles",
            "related_articles_translations",
        ],
    )

    article_id = schema.TextLine(
        title=_("Article ID"),
        description=_("[JATS XML: article-meta/article-id (pub-id-type=publisher-id)]"),
        required=False,
    )

    article_subtitle = schema.List(
        title=_("Article Subtitle"),
        description=_("One per line. [JATS XML: article-meta/title-group/subtitle]"),
        value_type=schema.TextLine(),
        required=False,
    )

    author_surname = schema.TextLine(
        title=_("Author Surname"),
        description=_("[JATS XML: article-meta/contrib-group/contrib[contrib-type=Autor]/name/surname]"),
        required=False,
    )

    co_author_surname = schema.TextLine(
        title=_("Co-Author Surname"),
        description=_("[JATS XML: article-meta/contrib-group/contrib[contrib-type=Co-Autor]/name/surname]"),
        required=False,
    )
    form.omitted("co_author_surname")

    co_author_aff = schema.TextLine(
        title=_("Co-Author Affiliation"),
        description=_("[JATS XML: article-meta/contrib-group/contrib[contrib-type=Co-Autor]/aff]"),
        required=False,
    )
    form.omitted("co_author_aff")

    self_uri = schema.TextLine(
        title=_("Self URI"),
        description=_("URL of the article. [JATS XML: article-meta/self-uri]"),
        required=False,
    )

    article_categories = schema.Text(
        title=_("Article Categories"),
        description=_("[JATS XML: article-meta/article-categories]"),
        required=False,
    )
    form.widget(article_categories=XmlEditorFieldWidget)
    form.omitted("article_categories")

    related_articles = schema.List(
        title=_("Related Articles"),
        description=_(
            "List of related articles (webcode values) separated by newlines. [JATS XML: article-meta/related-article[related-article-type=companion]]. This list can be transformed into links to the actual plone articles via the API."  # noqa: E501
        ),
        value_type=schema.TextLine(),
        required=False,
    )
    form.omitted("related_articles")

    related_articles_translations = schema.List(
        title=_("Related Articles Translations"),
        description=_(
            "List of translations (webcode values) separated by newlines. [JATS XML: article-meta/related-article[related-article-type=translated-article]]. This list can be transformed into links to the actual plone articles via the API."  # noqa: E501
        ),
        value_type=schema.TextLine(),
        required=False,
    )
    form.omitted("related_articles_translations")

    # --- Publication Dates ---

    model.fieldset(
        "pub_dates",
        label=_("Publication Dates"),
        fields=[
            "pub_date_ausgabedatum",
            "pub_date_aktualisierte_fassung",
            "history_initial_publication",
            "history_correction",
            "history_latest_version",
        ],
    )

    pub_date_ausgabedatum = schema.Date(
        title=_("Publication Date (Ausgabedatum)"),
        description=_("[JATS XML: article-meta/pub-date[date-type=Ausgabedatum]]"),
        required=False,
    )

    pub_date_aktualisierte_fassung = schema.Date(
        title=_("Publication Date (Aktualisierte Fassung)"),
        description=_("[JATS XML: article-meta/pub-date[date-type=AktualisierteFassung]]"),
        required=False,
    )

    history_initial_publication = schema.TextLine(
        title=_("Initial Publication Year"),
        description=_("[JATS XML: article-meta/history/date[date-type=initial-publication]]/year]"),
        required=False,
    )

    history_correction = schema.TextLine(
        title=_("Correction Year"),
        description=_("[JATS XML: article-meta/history/date[date-type=correction]]/year"),
        required=False,
    )

    history_latest_version = schema.TextLine(
        title=_("Latest Version Year"),
        description=_("[JATS XML: article-meta/history/date[date-type=latest-version]]/year"),
        required=False,
    )

    # --- Copyright ---

    model.fieldset(
        "copyright",
        label=_("Copyright"),
        fields=[
            "copyright_statement",
            "copyright_holder",
        ],
    )

    copyright_statement = schema.Text(
        title=_("Copyright Statement"),
        description=_("[JATS XML: article-meta/permissions/copyright-statement]"),
        required=False,
    )

    copyright_holder = schema.TextLine(
        title=_("Copyright Holder"),
        description=_("[JATS XML: article-meta/permissions/copyright-holder]"),
        required=False,
    )

    # --- Abstracts & Keywords ---

    # TODO translate
    model.fieldset(
        "abstracts_keywords",
        label=_("Abstracts"),
        fields=[
            "abstract_short_title",
            "abstract_short",
            "abstract_summary_title",
            "abstract_summary",
        ],
    )

    textindexer.searchable("abstract_short_title")
    abstract_short_title = schema.TextLine(
        title=_("Short Abstract Title"),
        description=_("[JATS XML: article-meta/abstract[abstract-type=short]/title]"),
        required=False,
    )

    textindexer.searchable("abstract_short")
    abstract_short = schema.Text(
        title=_("Short Abstract"),
        description=_("[JATS XML: article-meta/abstract[abstract-type=short]/p]"),
        required=False,
    )

    abstract_summary_title = schema.TextLine(
        title=_("Summary Abstract Title"),
        description=_("[JATS XML: article-meta/abstract[abstract-type=summary]/title]"),
        required=False,
    )

    abstract_summary = schema.Text(
        title=_("Summary Abstract"),
        description=_("[JATS XML: article-meta/abstract[abstract-type=summary]/p]"),
        required=False,
    )

    # --- DGUV Metadata ---

    model.fieldset(
        "dguv_meta",
        label=_("DGUV Metadata"),
        fields=[
            "beschreibender_typ",
            "bisherige_bestellnummer",
            "organisationseinheit",
            "fachbereich",
            "sachgebiet",
            "bildnachweis",
            "ueberschriften_mit_nummerierung",
            "dguv_hint_level",
            "dguv_hint_type",
            "dguv_hint_title",
            "dguv_hint_text",
        ],
    )

    beschreibender_typ = schema.TextLine(
        title=_("Beschreibender Typ"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='Beschreibender Typ']"),
        required=False,
    )

    bisherige_bestellnummer = schema.TextLine(
        title=_("Bisherige Bestellnummer"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='Bisherige Bestellnummer']"),
        required=False,
    )

    organisationseinheit = schema.TextLine(
        title=_("Organisationseinheit"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='Organisationseinheit']"),
        required=False,
    )

    fachbereich = schema.TextLine(
        title=_("Fachbereich"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='Fachbereich']"),
        required=False,
    )

    sachgebiet = schema.TextLine(
        title=_("Sachgebiet"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='Sachgebiet']"),
        required=False,
    )

    bildnachweis = schema.TextLine(
        title=_("Bildnachweis"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='Bildnachweis']"),
        required=False,
    )

    ueberschriften_mit_nummerierung = schema.Bool(
        title=_("Überschriften mit Nummerierung"),
        description=_(
            "[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='Überschriften mit Nummerierung']"
        ),
        required=False,
    )

    dguv_hint_level = schema.TextLine(
        title=_("dguv-hint-level"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='dguv-hint-level']"),
        required=False,
    )

    dguv_hint_type = schema.TextLine(
        title=_("dguv-hint-type"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='dguv-hint-type']"),
        required=False,
    )

    dguv_hint_title = schema.TextLine(
        title=_("dguv-hint-title"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='dguv-hint-title']"),
        required=False,
    )

    dguv_hint_text = schema.TextLine(
        title=_("dguv-hint-text"),
        description=_("[JATS XML: article-meta/custom-meta-group/custom-meta/metaname='dguv-hint-text']"),
        required=False,
    )

    # Internal fields, not shown on add/edit forms
    form.omitted("html_content_rev")
    html_content_rev = schema.SourceText(
        title=_("HTML Content Revision"),
        description=_("Stores the HTML content of the article for versioning purposes."),
        required=False,
    )

    form.omitted("jats_content_rev")
    jats_content_rev = schema.SourceText(
        title=_("JATS Content Revision"),
        description=_("Stores the JATS XML content of the article for versioning purposes."),
        required=False,
    )

    # --- Kategorisierung ---

    model.fieldset(
        "categorization",
        label=_("Categorization"),
        fields=[
            "related_items_translations",
        ],
    )

    form.widget(
        "related_items_translations",
        ContentBrowserFieldWidget,
        vocabulary="plone.app.vocabularies.Catalog",
        pattern_options={
            "selectableTypes": ["Article"],
        },
    )
    related_items_translations = RelationList(
        title=_("Language Variants"),
        description=_("[JATS XML: article-meta/related-article[@related-article-type='translated-article']]"),
        required=False,
        default=[],
        value_type=RelationChoice(title=_("Language Variants"), vocabulary="plone.app.vocabularies.Catalog"),
    )


@implementer(IArticle)
class Article(Container):
    """Content-type class for IArticle"""

    def SearchableFullText(self):
        """Collect searchable text for the article for full-text indexing."""
        values = _collect_text_values(self)
        return " ".join(str(value) for value in values if value)
