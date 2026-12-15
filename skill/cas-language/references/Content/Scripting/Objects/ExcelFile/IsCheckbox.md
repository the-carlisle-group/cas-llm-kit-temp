# IsCheckbox
Check if a cell contains a Checkbox control.

### Syntax
`ExcelFile.IsCheckbox range`

### Argument
range - CharString

### Result
Boolean

### Example
```
rg←CharString.New 'A2'
xl ← ExcelFile.New''
b ← xl.IsCheckbox rg
xl.InsertCheckbox rg 1
xl.SetCheckboxValue rg 0
```
