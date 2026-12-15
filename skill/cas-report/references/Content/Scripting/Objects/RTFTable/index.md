
# RTFTable

Constructs RTF tables, for use with the AddTable method of the RTFDocument object.

To create a new table with 4 rows and 3 columns:

RTFTable.New 4 3
The Values property specifies the table values.

The HeadingRows property specifies the number of rows at the top of the tables to be considered as headers. These rows will be repeated across page breaks.

The KeepWithNextRow property specifies that a page break should be discouraged at the next row.

The following properties may be set for each cell in the table. You may set the property directly or use the corresponding Set method, described below.

The Alignment property specifies the cell alignment and may be 'R' 'L' 'C' 'J' or Right, Left, Center or Justified.

The Width property specifies the cell width as a percentage of the page width. The Shading property specifies the percentage of gray shading. The Style property specifies the style number.

The TopBorderWidth, BottomBorderWidth etc, specify the cell border widths in points. The TopBorderColor, BottomBorderColor, etc, specify the cell border color index.

The Padding property specifies the number of points of space before and after the cell contents and the cell border. It defaults to 3 points. The SpaceAbove and the SpaceBelow properties specify the number of points between the cell contents and the top and bottom cell borders. They each default to 3 points.

The SetAltRowShading method provides alternate row shading. The argument is one or more integers specifying the shading percentage for successive rows. The pattern is automatically repeated for the length of the table. For example, for 5 percent alternate row shading:

T.SetAltRowShading 0 5

The Set methods provide a convenient way to set properties that vary by cell. All of the Set methods use the same syntax, and take 3 arguments: The axis or coordinate type, the indices, and the property value. The property for multiple rows, columns, or cells may be specified at one time. For example, to left justify the first column:

T.SetAlignment 'Cols' 1 'L'
And to left justify the first column, and right justify the third column:

T.SetAlignment 'Cols'(1 3) ('L' 'R')
To make the 3rd cell in the first row 30 percent of the page width, and the following two cells disappear:

T.SetWidth 'Cells' ((1 3) (1 4) (1 5)) (30 0 0)
If you have a Field object F, that flags specific rows (usually obtained by RecordSet.Evaluate), you can use it to set attributes:

T.SetShading 'Cells' (F 3) 10
Negative indices may be used to specify columns or rows from the end of the table. For example, to place a 2 point border around all cells in the first and last rows:

T.SetBorderWidth 'Rows' (1 -1) (2)
To indicate all rows or all columns, use a zero.

The Box method sets the border widths of a rectangular set of cells to form a box. For example, to set place a 2 point box around cells (2,2) to (4,4):

T.Box (2 2) (4 4) (2)
The Span method sets the widths of a set of contiguous cells in a particular row such that the first cell spans the entire set, and the remaining cells are hidden. For example, to have the first cell span 3 columns, including itself:

T.Span 1 1 3

Use a 0 to indicate all cells to the right of the first cell.

To place a bitmap image into a cell:

T.SetCellPicture 1 1 'C:\myfolder\mybitmap.bmp'
Jump Starting RTFTables with other Objects

The right argument to the New method may be a RecordSet. For example, to print out the rows of a record set R, with alternate row shading, in document D, simply write:

T ← RTFTable.New R
T.SetAltRowShading 0 5
D.Add T
If you do not need to set any specific properties of the RTFTable, you can add the RecordSet to the report directly, without creating the RTFTable object:

D.Add R
The right argument to the New method may

PartSum ← Loans.RunReport 'Partition Summary' 'My Part Sum'
T ← RTFTable.New PartSum
D.Add T
Any object that may be passed to RTFTable.New may also be passed directly to RTFDocument.Add. If you pass an object directly to RTFDocument.Add, there is no opportunity to modify the RTFTable object.

If a CAS report contains multiple tables due to grouping, only the first table will accessible in the result of RTFTable.New. However, if a CAS report with multiple tables is passed directly to the RTFDocument.Add method, then all of the tables will be added to the document.
