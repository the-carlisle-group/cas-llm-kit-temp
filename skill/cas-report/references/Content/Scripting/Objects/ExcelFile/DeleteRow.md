# DeleteRow
Delete a sheet row in the active sheet.

### Syntax
`ExcelFile.DeleteRow rowNumber`

### Argument
rowNumber - Numeric

### Result
N/A

### Example

```
xl ← ExcelFile.Open 'c:\temp\file.xlsx'
xl.MakeVisible 1
xl.DeleteRow 1
```
