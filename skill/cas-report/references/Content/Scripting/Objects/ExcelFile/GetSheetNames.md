# GetSheetNames
Get all sheet names.

Result will strip any trailing blanks of sheet names. This may cause a potential issue when referencing sheets from the list.

### Syntax
`ExcelFile.GetSheetNames emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
XL ← ExcelFile.Open 'c:\temp\file.xlsx'
L ← XL.GetSheetNames ''
L.Show ''
```
