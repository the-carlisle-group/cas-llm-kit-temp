# GetActiveSheetName
Get current Active sheet.

### Syntax
`ExcelFile.GetActiveSheetName emptyString`

### Argument
emptyString

### Result
CharString

### Example

```
XL ← ExcelFile.Open 'c:\temp\file.xlsx'
AS ← XL.GetActiveSheetName ''
AS.Show ''
```
