from plone.dexterity.content import Container
from uvnxs.publication.content.common import IArticleChild
from uvnxs.publication.content.common import ICommon
from zope.interface import implementer


class IBack(ICommon, IArticleChild):
    """Marker interface and Dexterity Python Schema for Back"""


@implementer(IBack)
class Back(Container):
    """Content-type class for IBack"""
