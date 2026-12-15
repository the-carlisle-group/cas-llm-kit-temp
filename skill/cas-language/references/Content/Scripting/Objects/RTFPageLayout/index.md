
# RTFPageLayout

Specifies page layout parameters for an RTF document.

The PageSize property specifies the paper size, and may be set to 'US Letter' or 'A4'.

The Orientation property specifies the page orientation and may be Landscape or Portrait (the default).

The Columns property specifies the number of columns on the page. It defaults to 1. The ColumnSpacing property specifies the space between columns in inches. The default ⍴ inch.

The Margins property specifies, in order, the top, left, bottom and right margins.

The Offsets property specifies the distance between headers and footers and the main body of the page.

An RTFPageLayout object is used with the SetPageLayout method of the RTFDocument object.
