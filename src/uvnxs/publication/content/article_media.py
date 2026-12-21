from plone.dexterity.content import Container
from uvnxs.publication.content.common import IArticleChild
from zope.interface import implementer


# from uvnxs.publication import _


class IArticleMedia(IArticleChild):
    """Marker interface and Dexterity Python Schema for ArticleMedia"""


@implementer(IArticleMedia)
class ArticleMedia(Container):
    """Content-type class for IArticleMedia"""
