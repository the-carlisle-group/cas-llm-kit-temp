# AutoFit
Resize all columns in the current active sheet.

### Syntax
`ExcelFile.AutoFit range`

### Argument
range - CharString

### Result
N/A

### Example

```
XL ← ExcelFile.Open 'c:\temp\file.xlsx'

⍝ Autofit all columns
XL.AutoFit ''

⍝ Autofit columns of in a specific range
XL.AutoFit 'A1:B10'
```
