
# RTFDocument

Creates presentation quality Rich Text Format (RTF) documents, suitable for use with MS Word.

The Title, Subject, Company and Author properties populate the corresponding values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method, and as the default file name when saving the document.

The AddPara method adds a paragraph of text to the document. It may take an RTFParagraph object as its input, or the paragraph style and text directly.

The AddBox method adds a box to the document, specified as an RTFBox object.

The AddHeader method specifies the document's header, and takes an RTFHeader object as its argument. The AddFooter method specifies the document's footer, and takes an RTFFooter object as its argument.

The AddTable method adds a table to the document, specified as an RTFTable object

The SetPageLayout method sets and initiates the page layout. It takes an RTFPageLayout objects as its argument.

The AddPageBreak method adds a page break. The AddSectionBreak method adds a section break.

The Show method displays the report.

The SaveAs method saves the report to file name specified. Reports are saved with a .rtf extenstion

.
