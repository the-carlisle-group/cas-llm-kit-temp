
# RTFParagraph

Constructs paragraphs for RTF documents..

Paragraphs are constructed using the RTFParagraph object, and then appended to the document using the Add method of the RTFDocument object. For example:

D ← RTFDocument.New ''
P ← RTFParagraph.New ''
	P.Add 'This is some text'
	D.Add P
	

Paragraphs may also be used as values in table cells:

T ← RTFTable.New 2 2
P ← RTFParagraph.New ''
	P.Add 'This is some text'
	T.SetCellValue P

The Style property specifies the name of the paragraph style. Some of the properties associated with the Style object like Bold, Italic, KeepWithNext, may be set directly in the Paragraph object.

The Embolden, Italicize, and Size methods are used to mark up text for inline styling:

P.Add P.Embolden 'I am Bold'
P.Add P.Size 22 'This will display in a 22 point font.'
The AddCenter sets and inserts a center-justified tab at the middle of the page for its text argument. The AddRight inserts a right-justified tab at the right margin for its text argument.

The Tabs property is a set of tab stops. It may be assigned directly, or appended to via the SetTab method. The Tab property is an RTF tab tag, used to insert a tab in a text string. Note that is generally much easier to use the RTFTable object than to use tabs.

The PageNumber property specifies the current page number.
