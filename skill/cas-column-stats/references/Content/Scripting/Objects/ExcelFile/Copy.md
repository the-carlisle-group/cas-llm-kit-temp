# Copy
Copy a specified range to the Clipboard.

### Syntax
`ExcelFile.Copy range`

### Argument
range - CharString

> Value can be a range (A1:B5), a named range, or empty ('') to copy the entire sheet.

### Result
N/A

### Example

```
XL ← ExcelFile.Open 'c:\temp\file.xlsx'
XL.Copy 'B3:C3'
XL.Copy 'ANNUAL_TOTALS'
XL.Copy ''
```
