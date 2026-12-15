# DeleteColumn
Delete column in the active sheet. 

### Syntax
`ExcelFile.DeleteColumn sheetName`

### Argument
sheetName - CharString

### Result
N/A

### Example

```
xl ← ExcelFile.New ''
xl.MakeVisible 1
xl.DeleteColumn 'B'
```
