
# RTFHeader

Specifies a document header for an RTFDocument object.

The RTFHeader object is used to create document headers. The Add method adds RTFParagraph, RTFTable, and RTFPicture objects to the header.

The AddPicture method takes a bitmap file name as its argument, and adds the bitmap image to the header.

The AddPara method adds text to the header, without having to create an RTFParagraph object. AddPara takes two inputs: a style name and the paragraph text.

The AddHeader method of the RTFDocument object is used to actually set the header in the document.

The following example creates a header with a bitmap image and a title, and adds it to a document:

H ← RTFHeader.New ''
H.AddPicture 'C:\PORTS\APL.BMP'
H.AddPara 'Title' 'The Carlisle Group'
D.AddHeader H
The following example creates a header with a 3-column table, containing text and an image:


T ← RTFTable.New 1 3
T.SetWidth 'Cols' 0 (30 40 30 )
T.SetCellValue 1 1 'Prepared by Paul'
T.SetCellValue 1 2 'The Carlisle Group'
T.SetCellPicture 1 2 'C:\mydir\mybitmap.BMP'
T.SetAlignment 'Cols' (0) 'LCR'
T.SetStyle 'Cols' (1 2) ('Normal' 'Title')
H ← RTFHeader.New ''
H.Add T
D.Add H
