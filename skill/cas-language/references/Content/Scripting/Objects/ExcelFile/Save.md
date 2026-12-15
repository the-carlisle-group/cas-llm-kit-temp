# Save
The save the current file. If the file is a new unnamed Excel file, use the SaveAs method should be used.

### Syntax
`ExcelFile.Save emptyString`

### Argument
emptyString

### Result
N/A

### Example

```
XL ← ExcelFile.Open 'c:\temp\file.xlsx'
XL.Save ''
```
