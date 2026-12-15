# Open
Open an Excel file.

### Syntax
`ExcelFile.Open filePath [password] [readOnly] [newInstance]`

### Arguments
filePath - CharString

> Fully qualified path

[password] - CharString

> Open a protected file without a password popup.

[readOnly] - Boolean

> Open file in ReadOnly mode.

[newInstance] - Boolean

> Create a new Excel process for the object instance.

### Result
ExcelFile

### Example
```
XL ← ExcelFile.Open 'C:\MyFolder\MyExcelFile.xls'
XL ← ExcelFile.Open 'C:\MyFolder\MyExcelFile.xls' 'mypassword'
XL ← ExcelFile.Open 'C:\MyFolder\MyExcelFile.xls' '' 1
XL ← ExcelFile.Open 'C:\MyFolder\MyExcelFile.xls' '' 1 1
```
