# InsertRows

Insert a number of blank rows at a specified row.

The method takes two arguments. The first is the start row and the second is the number of blank rows to insert.

### Syntax
ExcelFile.InsertRows start count

### Arguments
start - Numeric

count - Numeric

### Result
N/A

### Example
```
filePath ← CharString.New 'c:\temp\file.xls'
 XL ← ExcelFile.New filePath
 XL.InsertRows 1 5
 RS ← XL.Get ''
```
