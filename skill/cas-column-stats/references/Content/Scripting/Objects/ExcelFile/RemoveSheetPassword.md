# RemoveSheetPassword

Remove current active sheet password. The method takes a CharString containing the current password.

### Syntax
ExcelFile.RemoveSheetPassword pw

### Arguments
pw - CharString

### Result
N/A

### Example
```
XL ← ExcelFile.Open 'c:\temp\book.xlsx'
XL.SetActiveSheet 'Sheet1'
XL.RemoveSheetPassword 'tryagain'
XL.Save ''
XL.MakeVisible 1
```
