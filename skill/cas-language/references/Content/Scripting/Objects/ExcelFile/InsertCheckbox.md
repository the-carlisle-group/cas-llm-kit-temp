# InsertCheckbox
Insert a Checkbox control into a cell range.

### Syntax
`ExcelFile.InsertCheckbox range value`

### Argument
range - CharString

value - Boolean

### Result
N/A

### Example
```
rg←CharString.New 'A2'
xl ← ExcelFile.New''
b ← xl.IsCheckbox rg
xl.InsertCheckbox rg 1
xl.SetCheckboxValue rg 0
```
