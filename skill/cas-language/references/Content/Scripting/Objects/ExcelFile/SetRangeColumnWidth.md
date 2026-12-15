# SetRangeColumnWidth

Set the width of columns in a specified range.

### Syntax
`ExcelFile.SetRangeColumnWidth range width`

### Arguments
range - CharString

>A valid Excel range string.

width - Numeric

>Column width in points.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
XL.SetRangeColumnWidth 'A:B' 12
```
