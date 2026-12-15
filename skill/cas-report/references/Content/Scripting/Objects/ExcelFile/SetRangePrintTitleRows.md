# SetRangePrintTitleRows

Define a range to be used as print title rows.

### Syntax
`ExcelFile.SetRangePrintTitleRows range flag`

### Arguments
range - CharString

>A valid Excel range string.

flag - Boolean

>Use 1 to enable print title rows and 0 to disable.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
XL.SetRangePrintTitleRows 'B2:B4' 1
```
