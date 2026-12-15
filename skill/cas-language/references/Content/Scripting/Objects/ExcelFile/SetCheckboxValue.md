# SetCheckboxValue
Set a Checkbox to On/Off in a cell.  

Error is cell does not contain a Checkbox.

### Syntax
`ExcelFile.IsCheckbox range value`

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
