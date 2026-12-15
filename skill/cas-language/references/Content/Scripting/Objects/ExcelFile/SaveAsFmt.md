# SaveAsFmt
Save the file using a specific format. 

The format definitions can be found at here: https://msdn.microsoft.com/en-us/library/office/ff198017.aspx

*File path extension must match the desired format.*

### Syntax
`ExcelFile.SaveAsFmt path xlFileType`

### Argument
name - CharString

> New file path

xlFileType - CharString

> File format per specification. 

### Result
N/A

### Example
```
FN ← CharString.New 'c:\temp\file.xls'
TP ← CharString.New 'xlExcel8'
CS ← CharString.New 'TEST'

XL ← ExcelFile.New ''
XL.Put 'A1' CS
XL.SaveAsFmt FN TP
```
