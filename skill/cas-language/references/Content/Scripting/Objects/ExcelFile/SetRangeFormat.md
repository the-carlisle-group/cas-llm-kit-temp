# SetRangeFormat

Format a range of cells.

### Syntax
`ExcelFile.SetRangeFormat range format`

### Arguments
range - CharString

>A valid Excel range string. Use '' to select the entire sheet.

format - CharString

>A valid Excel NumberFormat string.

### Result
N/A

### Example

```
XL.SetRangeFormat '' '@'
XL.SetRangeFormat 'A1' '[Red]@'
```
