# SetActiveWorkbook

Set workbook to be active in ExcelFile object.

### Syntax
ExcelFile.SetActiveWorkbook name

### Arguments
name - CharString

### Result
N/A

### Example

```
filePath ← CharString.New 'c:\temp\file.xls'
XL ← ExcelFile.New filePath
XL.SetActiveWorkbook 'WB Name'
```
