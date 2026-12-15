# SetWorkbookPassword

Set or remove current file password. The method takes a CharString containing the password or a blank string to remove a password.

### Syntax
ExcelFile.SetWorkbookPassword pw

### Arguments
pw - CharString

### Result
N/A

### Example
```
XL ← ExcelFile.Open 'c:\temp\book.xlsx'
XL.SetWorkbookPassword 'tryagain'
XL.Save ''
XL.SetWorkbookPassword ''
XL.Save ''
XL.MakeVisible 1
```
