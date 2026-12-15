# SetRangeFreezePanes

Define a range to freeze on a sheet.

### Syntax
`ExcelFile.SetRangeFreezePanes range flag`

### Arguments
range - CharString

>A valid Excel range string.

flag - Boolean

>Use 1 to enable freeze panes and 0 to disable.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
XL.SetRangeFreezePanes 'B2:B4' 1
```
