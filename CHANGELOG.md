# Changelog

<!--
   You should *NOT* be adding new change log entries to this file.
   You should create a file in the news directory instead.
   For helpful instructions, please see:
   https://github.com/plone/plone.releaser/blob/master/ADD-A-NEWS-ITEM.rst
-->

<!-- towncrier release notes start -->

## 1.0.2 (2026-12-23)


### Bug fixes:

- improve pagination for many pages [#c114d7c](https://github.com/educorvi/uvnxs.publication/issues/c114d7c)

## 1.0.1 (2026-12-23)


### Bug fixes:

- fix error in landing page [#30b6353](https://github.com/educorvi/uvnxs.publication/issues/30b6353)

## 1.0.0 (2026-12-23)


### New features:

- lazy load matches in search results [#af0b334](https://github.com/educorvi/uvnxs.publication/issues/af0b334)
- paginate search results [#664e7c1](https://github.com/educorvi/uvnxs.publication/issues/664e7c1)


### Bug fixes:

- animate the opening of 'show more results' [#47b0925](https://github.com/educorvi/uvnxs.publication/issues/47b0925)
- ensure downloaded PDF blob is created with correct MIME type (fixes iOS bug) [#0042cb9](https://github.com/educorvi/uvnxs.publication/issues/0042cb9)
- update search result expansion label [#dadf7fa](https://github.com/educorvi/uvnxs.publication/issues/dadf7fa)
- remove 'Muster-' from VORSCHRIFT_VALUE to fix search ranking [#6fe8d1c](https://github.com/educorvi/uvnxs.publication/issues/6fe8d1c)


### Internal:

- lint and format vue components [#1a459fd](https://github.com/educorvi/uvnxs.publication/issues/1a459fd)
- add Storybook CLI lockfile [#accdfe6](https://github.com/educorvi/uvnxs.publication/issues/accdfe6)
- update deps of vue components [#2cc1882](https://github.com/educorvi/uvnxs.publication/issues/2cc1882)
- refactor search to use brains [#14fe0f5](https://github.com/educorvi/uvnxs.publication/issues/14fe0f5)
- cleanup issues from new feature [#1673123](https://github.com/educorvi/uvnxs.publication/issues/1673123)

## 1.0.0a66 (2026-12-22)


### Bug fixes:

- fix migration [#f8eb6c3](https://github.com/educorvi/uvnxs.publication/issues/f8eb6c3)

## 1.0.0a65 (2026-12-22)


### New features:

- enhance search snippet styling and expand/collapse functionality [#8dc4d59](https://github.com/educorvi/uvnxs.publication/issues/8dc4d59)


### Bug fixes:

- styling of show more button [#ca4cbfe](https://github.com/educorvi/uvnxs.publication/issues/ca4cbfe)
- update color by replacing pink with white and removing unused pink variable [#ccd0b39](https://github.com/educorvi/uvnxs.publication/issues/ccd0b39)
- update icon for DGUV Medien link from books to shopping cart [#241deb2](https://github.com/educorvi/uvnxs.publication/issues/241deb2)
- move table styles to data attributes in HTML export [#644fb81](https://github.com/educorvi/uvnxs.publication/issues/644fb81)

## 1.0.0a64 (2026-12-21)


### New features:

- styles for dguv hints [#e5f12ca](https://github.com/educorvi/uvnxs.publication/issues/e5f12ca)


### Bug fixes:

- persist actions in xml, upgrade step [#33ad7af](https://github.com/educorvi/uvnxs.publication/issues/33ad7af)
- add missing subscriber for articlemedia children [#a8307f7](https://github.com/educorvi/uvnxs.publication/issues/a8307f7)
- fix upgrade step for old system states [#ccc1113](https://github.com/educorvi/uvnxs.publication/issues/ccc1113)
- subscriber of modify/delete event raises exception [#dcc87b6](https://github.com/educorvi/uvnxs.publication/issues/dcc87b6)
- correctly register subscribers to clear cache and propagate modification to article [#dd18faa](https://github.com/educorvi/uvnxs.publication/issues/dd18faa)
- add facetedsearch to metadata dependencies [#1f54e56](https://github.com/educorvi/uvnxs.publication/issues/1f54e56)

## 1.0.0a63 (2026-12-18)


### Bug fixes:

- fix overflow bug in publications [#4f14efe](https://github.com/educorvi/uvnxs.publication/issues/4f14efe)


### Internal:

- remove old not working indexer source checkout [#5b2ba36](https://github.com/educorvi/uvnxs.publication/issues/5b2ba36)

## 1.0.0a62 (2026-12-16)


### New features:

- importexport-api-view [#9ee3c7a](https://github.com/educorvi/uvnxs.publication/issues/9ee3c7a)


### Bug fixes:

- improve race condition of cache clearing after modifying article [#23b8047](https://github.com/educorvi/uvnxs.publication/issues/23b8047)
- exclude types from search [#eecd763](https://github.com/educorvi/uvnxs.publication/issues/eecd763)

## 1.0.0a61 (2026-12-09)


### Bug fixes:

- handle relation broken events when deleting articles - to be able to delete articles with self references [#a3f7e3a](https://github.com/educorvi/uvnxs.publication/issues/a3f7e3a)
- styling of images in branchenregeln and in titles [#9b1010c](https://github.com/educorvi/uvnxs.publication/issues/9b1010c)

## 1.0.0a60 (2026-12-09)


### New features:

- recreate hidden fields on delete of referenced articles / translations [#4c7e30a](https://github.com/educorvi/uvnxs.publication/issues/4c7e30a)


### Bug fixes:

- jats list view error on empty subtitle [#bb4f6d6](https://github.com/educorvi/uvnxs.publication/issues/bb4f6d6)
- body auto creation correct title [#77d35e0](https://github.com/educorvi/uvnxs.publication/issues/77d35e0)


### Internal:

- format and lint [#43d5299](https://github.com/educorvi/uvnxs.publication/issues/43d5299)

## 1.0.0a59 (2026-12-09)


### Bug fixes:

- update translation strings, hidden fields and added hint fields [#7bfcbca](https://github.com/educorvi/uvnxs.publication/issues/7bfcbca)
- correct translations [#0725d5c](https://github.com/educorvi/uvnxs.publication/issues/0725d5c)

## 1.0.0a58 (2026-12-03)


### Bug fixes:

- link styling [#5c5d6a3](https://github.com/educorvi/uvnxs.publication/issues/5c5d6a3)
- update table styling for layout tables [#c4e220f](https://github.com/educorvi/uvnxs.publication/issues/c4e220f)
- remove styling for splitted sections [#3cef74d](https://github.com/educorvi/uvnxs.publication/issues/3cef74d)
- link styling in tables [#7223699](https://github.com/educorvi/uvnxs.publication/issues/7223699)

## 1.0.0a57 (2026-11-30)


### Bug fixes:

- update styles for special headings [#10091a4](https://github.com/educorvi/uvnxs.publication/issues/10091a4)
- adjust padding for boxed text and section titles [#a5094a6](https://github.com/educorvi/uvnxs.publication/issues/a5094a6)
- update image sizing to use percentage units instead of cqw [#312918b](https://github.com/educorvi/uvnxs.publication/issues/312918b)
- adapt styles for new header and metadata [#609c765](https://github.com/educorvi/uvnxs.publication/issues/609c765)
- display article-id as toc header [#c284e23](https://github.com/educorvi/uvnxs.publication/issues/c284e23)
- remove zebra coloring of tables [#d63bfdd](https://github.com/educorvi/uvnxs.publication/issues/d63bfdd)
- update color variables for primary light and red light themes [#99dc4eb](https://github.com/educorvi/uvnxs.publication/issues/99dc4eb)
- remove redundant closing script tag in jats_html_view.pt [#d4e0ae4](https://github.com/educorvi/uvnxs.publication/issues/d4e0ae4)
- set nested ul list-style-type to dashes [#d3f3f19](https://github.com/educorvi/uvnxs.publication/issues/d3f3f19)
- display landing page text in search view if available [#7e1d006](https://github.com/educorvi/uvnxs.publication/issues/7e1d006)
- remove uppercase transformation from metadata table [#98e34d0](https://github.com/educorvi/uvnxs.publication/issues/98e34d0)
- update Search labels and font-size [#3617836](https://github.com/educorvi/uvnxs.publication/issues/3617836)

## 1.0.0a56 (2026-11-26)


### Bug fixes:

- use Plone translation domain for plone content types [#1bd5546](https://github.com/educorvi/uvnxs.publication/issues/1bd5546)
- if a p contains block elements, generate a div and wrap inline elements in own p [#d15122f](https://github.com/educorvi/uvnxs.publication/issues/d15122f)
- remove EasySection content type and related stuff [#8800151](https://github.com/educorvi/uvnxs.publication/issues/8800151)


### Internal:

- replace div elements with paragraph tags in caption templates [#bd5e6ce](https://github.com/educorvi/uvnxs.publication/issues/bd5e6ce)
- remove div elements from lists [#9c12372](https://github.com/educorvi/uvnxs.publication/issues/9c12372)
- update HTML structure for free list items and labels [#ffc8867](https://github.com/educorvi/uvnxs.publication/issues/ffc8867)

## 1.0.0a54 (2026-11-19)


### New features:

- add offcanvas TOC functionality and styles [#c323d79](https://github.com/educorvi/uvnxs.publication/issues/c323d79)
- make filters also dependent on rubriken if present [#05cf716](https://github.com/educorvi/uvnxs.publication/issues/05cf716)
- use search view template also for landing page [#969330d](https://github.com/educorvi/uvnxs.publication/issues/969330d)
- add section_id to ICommonSection, format [#492d18e](https://github.com/educorvi/uvnxs.publication/issues/492d18e)
- add prop sortBy to SearchResults component (initially selected sortBy option) [#236e515](https://github.com/educorvi/uvnxs.publication/issues/236e515)
- implement optional text field and collapsible for vur landing page [#f79311e](https://github.com/educorvi/uvnxs.publication/issues/f79311e)


### Bug fixes:

- enhance responsiveness of article actions and metadata [#672630a](https://github.com/educorvi/uvnxs.publication/issues/672630a)
- update color variables, enhance accessibility styles and adapt styles to html changes [#6a7962d](https://github.com/educorvi/uvnxs.publication/issues/6a7962d)
- toc link alignment [#982aa1e](https://github.com/educorvi/uvnxs.publication/issues/982aa1e)
- show correct message when site has no articles [#a9d59d6](https://github.com/educorvi/uvnxs.publication/issues/a9d59d6)
- hide searchbox and searchToggle only on landingpage and search [#c4a2c82](https://github.com/educorvi/uvnxs.publication/issues/c4a2c82)
- html export boyed-text icon, table borders and margins [#885ced1](https://github.com/educorvi/uvnxs.publication/issues/885ced1)
- enhance accessibility by adding ARIA attributes to TOC and buttons [#78894d3](https://github.com/educorvi/uvnxs.publication/issues/78894d3)
- fix dependencies in Multiselect [#99d47e0](https://github.com/educorvi/uvnxs.publication/issues/99d47e0)
- update script src attributes to use portal_url for dynamic resource loading [#66e827a](https://github.com/educorvi/uvnxs.publication/issues/66e827a)
- : unify styles in SearchFilters and SearchResult components [#90983fc](https://github.com/educorvi/uvnxs.publication/issues/90983fc)

## 1.0.0a53 (2026-11-12)


### New features:

- headings and boxed-text styles [#385518a](https://github.com/educorvi/uvnxs.publication/issues/385518a)
- styling of styled-content [#173a9f7](https://github.com/educorvi/uvnxs.publication/issues/173a9f7)
- styling for tables [#5007933](https://github.com/educorvi/uvnxs.publication/issues/5007933)
- styling of disp-quote and disp-formula [#6185428](https://github.com/educorvi/uvnxs.publication/issues/6185428)


### Bug fixes:

- styling for children of italic and bold [#5a7d3ab](https://github.com/educorvi/uvnxs.publication/issues/5a7d3ab)
- figure styling [#17c2c04](https://github.com/educorvi/uvnxs.publication/issues/17c2c04)
- suggestions [#52831d9](https://github.com/educorvi/uvnxs.publication/issues/52831d9)
- list styles [#dd6da9f](https://github.com/educorvi/uvnxs.publication/issues/dd6da9f)
- freie listen spacing [#5665f4a](https://github.com/educorvi/uvnxs.publication/issues/5665f4a)
- article sidebar toc styles responsiveness (sticky header) [#8319293](https://github.com/educorvi/uvnxs.publication/issues/8319293)

## 1.0.0a52 (2026-11-10)


### New features:

- restructure HTML template and styling for html view and make sidebar sticky [#f12ce23](https://github.com/educorvi/uvnxs.publication/issues/f12ce23)


### Bug fixes:

- update jats_importexport_client dependency to version 1.0.0a56 [#6c3a261](https://github.com/educorvi/uvnxs.publication/issues/6c3a261)

## 1.0.0a51 (2026-11-09)


### Bug fixes:

- ensure matches are initialized as empty list on webcode search [#c82d16f](https://github.com/educorvi/uvnxs.publication/issues/c82d16f)
- lists styling [#5480588](https://github.com/educorvi/uvnxs.publication/issues/5480588)

## 1.0.0a50 (2026-11-05)


### Bug fixes:

- organize and refactor html-export css, update heading styles, update spacing [#accceb0](https://github.com/educorvi/uvnxs.publication/issues/accceb0)
- add missing import for root.css in Storybook preview [#01cc0c1](https://github.com/educorvi/uvnxs.publication/issues/01cc0c1)


### Internal:

- reorganize CSS files and update styles for consistency [#0f58332](https://github.com/educorvi/uvnxs.publication/issues/0f58332)

## 1.0.0a49 (2026-11-04)


### Bug fixes:

- use vur landing page title as search view heading [#a86ce91](https://github.com/educorvi/uvnxs.publication/issues/a86ce91)
- rename PDF download button [#218c5c2](https://github.com/educorvi/uvnxs.publication/issues/218c5c2)
- hide searchbox in portal header [#03f8186](https://github.com/educorvi/uvnxs.publication/issues/03f8186)

## 1.0.0a48 (2026-11-03)


### Bug fixes:

- adapt export css to new classes [#5d6c88f](https://github.com/educorvi/uvnxs.publication/issues/5d6c88f)
- add missing registration of upgrade step 19 [#ecea267](https://github.com/educorvi/uvnxs.publication/issues/ecea267)

## 1.0.0a47 (2026-10-30)


### Bug fixes:

- update PDF download button to use <i> instead of <img> for icons [#5b31c4b](https://github.com/educorvi/uvnxs.publication/issues/5b31c4b)

## 1.0.0a46 (2026-10-30)


### New features:

- new button DGUV Medien and renamed PDF Download BUtton [#6a4a2f1](https://github.com/educorvi/uvnxs.publication/issues/6a4a2f1)


### Bug fixes:

- normal spinner in download button [#771b97f](https://github.com/educorvi/uvnxs.publication/issues/771b97f)
- fix card size and alignment [#022e499](https://github.com/educorvi/uvnxs.publication/issues/022e499)


### Internal:

- format [#b12be73](https://github.com/educorvi/uvnxs.publication/issues/b12be73)

## 1.0.0a45 (2026-10-29)


### New features:

- sort search results by relevance [#6f27300](https://github.com/educorvi/uvnxs.publication/issues/6f27300)


### Internal:

- format [#33b5d21](https://github.com/educorvi/uvnxs.publication/issues/33b5d21)
- fix types, pass uid everywhere and hide relevance sorting in folder view [#757be4d](https://github.com/educorvi/uvnxs.publication/issues/757be4d)
- update vite alias resolution to use `import.meta.dirname` [#cb2bbe0](https://github.com/educorvi/uvnxs.publication/issues/cb2bbe0)
- cleanup and use global initMultiShell [#e11792c](https://github.com/educorvi/uvnxs.publication/issues/e11792c)

## 1.0.0a44 (2026-10-20)


### Bug fixes:

- remove obsolete link replacement [#612c8ad](https://github.com/educorvi/uvnxs.publication/issues/612c8ad)
- styling sub and sup elements size [#2189f78](https://github.com/educorvi/uvnxs.publication/issues/2189f78)
- styling of image and table captions [#2ffcaf5](https://github.com/educorvi/uvnxs.publication/issues/2ffcaf5)

## 1.0.0a43 (2026-10-15)


### New features:

- show text snippets when searching documents [#ac80012](https://github.com/educorvi/uvnxs.publication/issues/ac80012)
- allow at most one of Body, Back and ArticleMedia per Article [#8732c99](https://github.com/educorvi/uvnxs.publication/issues/8732c99)
- add content_type ArticleMedia [#2d9a438](https://github.com/educorvi/uvnxs.publication/issues/2d9a438)


### Bug fixes:

- version and vur workflow [#6a590c7](https://github.com/educorvi/uvnxs.publication/issues/6a590c7)
- enable behavior plone.basic for ArticleMedia [#cdfef07](https://github.com/educorvi/uvnxs.publication/issues/cdfef07)

## 1.0.0a42 (2026-10-08)


### Bug fixes:

- html export link styling [#2948b87](https://github.com/educorvi/uvnxs.publication/issues/2948b87)
- seacrh view - splitted single subject into list of characters [#027c829](https://github.com/educorvi/uvnxs.publication/issues/027c829)
- search view - catch error when parsing query [#c6938d3](https://github.com/educorvi/uvnxs.publication/issues/c6938d3)

## 1.0.0a41 (2026-10-06)


### Bug fixes:

- hide plone.keywords viewlet for now [#ab9967e](https://github.com/educorvi/uvnxs.publication/issues/ab9967e)
- include article subtitle in article header [#b17b0e0](https://github.com/educorvi/uvnxs.publication/issues/b17b0e0)
- html styling: toc label and title one line, unify h4 h5 h6 [#38193e5](https://github.com/educorvi/uvnxs.publication/issues/38193e5)

## 1.0.0a40 (2026-09-30)


### Bug fixes:

- wait for export browser history [#c71d9ef](https://github.com/educorvi/uvnxs.publication/issues/c71d9ef)

## 1.0.0a39 (2026-09-29)


### Bug fixes:

- update version of jats_importexport_client [#3d6506f](https://github.com/educorvi/uvnxs.publication/issues/3d6506f)
- article export status only called on expand true [#d8dc2ea](https://github.com/educorvi/uvnxs.publication/issues/d8dc2ea)

## 1.0.0a38 (2026-09-23)


### Bug fixes:

- add subjects to searchable text [#038b412](https://github.com/educorvi/uvnxs.publication/issues/038b412)
- update modified date of article when children are modified [#818719d](https://github.com/educorvi/uvnxs.publication/issues/818719d)
- styling of label title [#4d5b977](https://github.com/educorvi/uvnxs.publication/issues/4d5b977)
- pull request comments, format, lint [#dc0dd05](https://github.com/educorvi/uvnxs.publication/issues/dc0dd05)
- hide relateditems viewlets for IArticle [#e05898a](https://github.com/educorvi/uvnxs.publication/issues/e05898a)
- subject buttons search [#e83a225](https://github.com/educorvi/uvnxs.publication/issues/e83a225)

## 1.0.0a37 (2026-09-22)


### Bug fixes:

- fix derivation of status endpoint url [#106e6db](https://github.com/educorvi/uvnxs.publication/issues/106e6db)

## 1.0.0a36 (2026-09-22)


### Internal:

- update Hatch build config to include XML editor artifacts [#ae5382c](https://github.com/educorvi/uvnxs.publication/issues/ae5382c)

## 1.0.0a35 (2026-09-22)


### New features:

- implement async export for PDFs [#b66467c](https://github.com/educorvi/uvnxs.publication/issues/b66467c)
- add TimeoutApiClient with default request timeouts [#9d421b8](https://github.com/educorvi/uvnxs.publication/issues/9d421b8)
- implement async export for html [#3dd53ae](https://github.com/educorvi/uvnxs.publication/issues/3dd53ae)


### Internal:

- update permission for JATS view configuration [#44a0661](https://github.com/educorvi/uvnxs.publication/issues/44a0661)
- improve PDF export with status endpoint query [#b0d1846](https://github.com/educorvi/uvnxs.publication/issues/b0d1846)
- reenable edit links in async HTML export [#2cea0eb](https://github.com/educorvi/uvnxs.publication/issues/2cea0eb)
- other non pdf views [#e821164](https://github.com/educorvi/uvnxs.publication/issues/e821164)
- refactor and enhance PDF export handling with improved status checks and error handling [#e170b22](https://github.com/educorvi/uvnxs.publication/issues/e170b22)
- update cache management API usage in subscriber logic [#f869112](https://github.com/educorvi/uvnxs.publication/issues/f869112)


### Tests

- add unit tests for export functionality and templates, including timeout handling, export statuses, and client-side scripts [#b7f8e63](https://github.com/educorvi/uvnxs.publication/issues/b7f8e63)

## 1.0.0a34 (2026-09-17)


### New features:

- treeview [#4f0fe3d](https://github.com/educorvi/uvnxs.publication/issues/4f0fe3d)


### Bug fixes:

- adapt clear-export-cache to new jats-importexport-client [#ccc7714](https://github.com/educorvi/uvnxs.publication/issues/ccc7714)
- pdf export toc styling [#6e370d2](https://github.com/educorvi/uvnxs.publication/issues/6e370d2)
- style h4, h5, h6 [#e5058bf](https://github.com/educorvi/uvnxs.publication/issues/e5058bf)

## 1.0.0a33 (2026-09-09)


### New features:

- vur workflow also for images and files [#9a9da5a](https://github.com/educorvi/uvnxs.publication/issues/9a9da5a)

## 1.0.0a32 (2026-09-08)


### Bug fixes:

- remove section label, add default for label_title_raw [#298495d](https://github.com/educorvi/uvnxs.publication/issues/298495d)

## 1.0.0a31 (2026-09-08)


### New features:

- add support for language variants [#836fafc](https://github.com/educorvi/uvnxs.publication/issues/836fafc)


### Bug fixes:

- correct image sizes [#3472142](https://github.com/educorvi/uvnxs.publication/issues/3472142)

## 1.0.0a30 (2026-09-02)


### Bug fixes:

- search path [#78c67de](https://github.com/educorvi/uvnxs.publication/issues/78c67de)

## 1.0.0a29 (2026-09-02)


### Bug fixes:

- search (#11) [#11](https://github.com/educorvi/uvnxs.publication/issues/11)


### Internal:

- revert remove wheel.force-include [#927096d](https://github.com/educorvi/uvnxs.publication/issues/927096d)

## 1.0.0a28 (2026-09-01)


### New features:

- views and search (#10) [#10](https://github.com/educorvi/uvnxs.publication/issues/10)

## 1.0.0a27 (2026-09-01)


### New features:

- styling for related articles [#b5c0c16](https://github.com/educorvi/uvnxs.publication/issues/b5c0c16)
- add "all_descendents" service to allow prefetching the article [#b230e7f](https://github.com/educorvi/uvnxs.publication/issues/b230e7f)
- replace external publication links with internal links in JATS HTML view [#4e87bf9](https://github.com/educorvi/uvnxs.publication/issues/4e87bf9)

## 1.0.0a26 (2026-08-28)


### New features:

- implement folder-based "rubriken" handling for VurLandingPage and adjust view configuration [#9d4169f](https://github.com/educorvi/uvnxs.publication/issues/9d4169f)


### Bug fixes:

- resolve issue with article subtitle array in list view [#385a239](https://github.com/educorvi/uvnxs.publication/issues/385a239)


### Internal:

- revert remove wheel.force-include [#ba16045](https://github.com/educorvi/uvnxs.publication/issues/ba16045)
- bump default profile version to 1010 and update related test [#62ca4a1](https://github.com/educorvi/uvnxs.publication/issues/62ca4a1)

## 1.0.0a25 (2026-08-27)


### New features:

- landing page view and folder filter view [#ede52a7](https://github.com/educorvi/uvnxs.publication/issues/ede52a7)

## 1.0.0a24 (2026-08-27)


### Bug fixes:

- handle missing attributes in keyword migration [#90a07c1](https://github.com/educorvi/uvnxs.publication/issues/90a07c1)

## 1.0.0a23 (2026-08-27)


### New features:

- change article metadata and behaviors, change catalog/index/workflow [#b4eed29](https://github.com/educorvi/uvnxs.publication/issues/b4eed29)
- add asynchronous PDF download functionality with spinner indicator [#76edb35](https://github.com/educorvi/uvnxs.publication/issues/76edb35)


### Bug fixes:

- prevent cache invalidation when specific header is present [#7af9fd9](https://github.com/educorvi/uvnxs.publication/issues/7af9fd9)
- html view translation and external link icon [#d0121c4](https://github.com/educorvi/uvnxs.publication/issues/d0121c4)


### Internal:

- revert remove wheel.force-include [#5b55b5a](https://github.com/educorvi/uvnxs.publication/issues/5b55b5a)

## 1.0.0a22 (2026-08-26)


### New features:

- style and print (#8) [#8](https://github.com/educorvi/uvnxs.publication/issues/8)

## 1.0.0a21 (2026-08-25)


### Bug fixes:

- include webcomponent [#2ca3f58](https://github.com/educorvi/uvnxs.publication/issues/2ca3f58)

## 1.0.0a20 (2026-08-25)


### Internal:

- pin hatchling [#b4866d9](https://github.com/educorvi/uvnxs.publication/issues/b4866d9)

## 1.0.0a19 (2026-08-25)


### New features:

- add support for collective collectionfilter and faceted search [#8efafdc](https://github.com/educorvi/uvnxs.publication/issues/8efafdc)
- event handler to save jats and html on version of article (#6) [#6](https://github.com/educorvi/uvnxs.publication/issues/6)
- remove front (#7) [#7](https://github.com/educorvi/uvnxs.publication/issues/7)


### Bug fixes:

- switch `article_subtitle` to list [#61a6d46](https://github.com/educorvi/uvnxs.publication/issues/61a6d46)
- add article_categories field with XML editor widget and omit unused fields [#bbc0f56](https://github.com/educorvi/uvnxs.publication/issues/bbc0f56)


### Internal:

- update dependencies in pyproject.toml [#a629bab](https://github.com/educorvi/uvnxs.publication/issues/a629bab)
- commit migration [#be063f4](https://github.com/educorvi/uvnxs.publication/issues/be063f4)

## 1.0.0a18 (2026-08-17)


### New features:

- new edit view for jats article [#3439284](https://github.com/educorvi/uvnxs.publication/issues/3439284)


### Bug fixes:

- remove jats-view (raw) from view methods [#f3a7b3f](https://github.com/educorvi/uvnxs.publication/issues/f3a7b3f)


### Internal:

- migration [#a041b21](https://github.com/educorvi/uvnxs.publication/issues/a041b21)

## 1.0.0a17 (2026-08-04)


### Bug fixes:

- fix translation issues [#ae437b4](https://github.com/educorvi/uvnxs.publication/issues/ae437b4)
- fix article eventhandler [#50c6fb1](https://github.com/educorvi/uvnxs.publication/issues/50c6fb1)


### Internal:

- migration [#1e4b991](https://github.com/educorvi/uvnxs.publication/issues/1e4b991)

## 1.0.0a16 (2026-07-27)


### New features:

- article eventhandler (#5) [#5](https://github.com/educorvi/uvnxs.publication/issues/5)

## 1.0.0a15 (2026-07-21)


### New features:

- allow EasySections inside Sections [#7de4e12](https://github.com/educorvi/uvnxs.publication/issues/7de4e12)
- add jats-list-view [#234861](https://github.com/educorvi/uvnxs.publication/issues/234861)


### Bug fixes:

- update translations [#02523cf](https://github.com/educorvi/uvnxs.publication/issues/02523cf)
- remove wheel.force-include from pyproject.toml [#4083699](https://github.com/educorvi/uvnxs.publication/issues/4083699)


### Internal:

- upgrade step [#2116f14](https://github.com/educorvi/uvnxs.publication/issues/2116f14)

## 1.0.0a14 (2026-07-17)


### Bug fixes:

- localize section fields and update translation files [#324399a](https://github.com/educorvi/uvnxs.publication/issues/324399a)

## 1.0.0a13 (2026-07-15)


### Bug fixes:

- update wheel config to force-include XML editor webcomponent files [#6351560](https://github.com/educorvi/uvnxs.publication/issues/6351560)

## 1.0.0a12 (2026-07-14)


### Bug fixes:

- add error handling for export cache clearing [#8f84fc6](https://github.com/educorvi/uvnxs.publication/issues/8f84fc6)

## 1.0.0a11 (2026-07-02)


### New features:

- add content type BauaDocument [#ae62acb](https://github.com/educorvi/uvnxs.publication/issues/ae62acb)


### Bug fixes:

- pyproject.toml [#007a712](https://github.com/educorvi/uvnxs.publication/issues/007a712)
- translations [#4e3e9b0](https://github.com/educorvi/uvnxs.publication/issues/4e3e9b0)

## 1.0.0a10 (2026-06-19)


### New features:

- basic easysection [#7550836](https://github.com/educorvi/uvnxs.publication/issues/7550836)


### Internal:

- news [#a3d0eb1](https://github.com/educorvi/uvnxs.publication/issues/a3d0eb1)

## 1.0.0a9 (2026-06-19)


### Bug fixes:

- allow xml formatting even if there are multiple root nodes [#2b939a2](https://github.com/educorvi/uvnxs.publication/issues/2b939a2)

## 1.0.0a8 (2026-06-19)

No significant changes.


## 1.0.0a7 (2026-06-19)


### New features:

- xml editor [#b8590ca](https://github.com/educorvi/uvnxs.publication/issues/b8590ca)


### Internal:

- pr review feedback [#5b357a4](https://github.com/educorvi/uvnxs.publication/issues/5b357a4)
- linting [#78035e3](https://github.com/educorvi/uvnxs.publication/issues/78035e3)
- translations [#e8e4df6](https://github.com/educorvi/uvnxs.publication/issues/e8e4df6)

## 1.0.0a6 (2026-06-05)


### New features:

- empty cache on update [#b1dda9b](https://github.com/educorvi/uvnxs.publication/issues/b1dda9b)

## 1.0.0a5 (2026-06-01)


### New features:

- API key support [#fff4c46](https://github.com/educorvi/uvnxs.publication/issues/fff4c46)


### Bug fixes:

- new response type [#e36624b](https://github.com/educorvi/uvnxs.publication/issues/e36624b)

## 1.0.0a4 (2026-05-29)


### New features:

- add control panel for UVNXS Publication settings [#8f606fc](https://github.com/educorvi/uvnxs.publication/issues/8f606fc)


### Bug fixes:

- update schema field type from `TextLine` to `Text` for `label_title_raw` [#dc39f17](https://github.com/educorvi/uvnxs.publication/issues/dc39f17)
- update default branch for jats-importexport client to `main` [#7585082](https://github.com/educorvi/uvnxs.publication/issues/7585082)

## 1.0.0a3 (2026-05-18)


### New features:

- add html raw view 

## 1.0.0a2 (2026-05-15)


### Bug fixes:

- fix empty metadata bug on import 

## 1.0.0a1 (2026-05-15)


### New features:

- Added German translations and updated the message catalogs for the package. 
- Added batch upload support to `upload_jats.py` and improved its progress and feedback output during imports. 
- Added extensive article and front metadata fields together with synchronization subscribers to keep related content data in sync. 
- Expanded the catalog configuration with comprehensive indexing and additional metadata columns for publication content. 


### Internal:

- Bumped the package version back to development as `1.0.0a1` after the `1.0.0a0` tag. 

## 1.0.0a0 (2026-05-12)


### Internal:

- Exclude testdata from source distribution. [#1](https://github.com/educorvi/uvnxs.publication/issues/1)
