# SetSheetPassword

Set current active sheet password. The method takes a CharString containing the password.

### Syntax
ExcelFile.SetSheetPassword pw

### Arguments
pw - CharString

### Result
N/A

### Example
```
XL ← ExcelFile.Open 'c:\temp\book.xlsx'
XL.SetActiveSheet 'Sheet1'
XL.SetSheetPassword 'tryagain'
XL.Save ''
XL.MakeVisible 1
```
