# SetRangeRowHeight

Set the height of rows in a specified range.

### Syntax
`ExcelFile.SetRangeRowHeight range height`

### Arguments
range - CharString

>A valid Excel range string.

height - Numeric

>Row height in points.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
XL.SetRangeRowHeight 'A:B' 12
```
