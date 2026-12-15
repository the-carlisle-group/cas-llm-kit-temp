# GetWorkbookNames
Get Excel session workbook names.

### Syntax
`ExcelFile.GetWorkbookNames emptyString`

### Arguments
emptyString

### Result
StringList

### Example

```
XL ← ExcelFile.New 'c:\temp\temp.xlsx'
RS ← XL.GetWorkbookNames ''
```
