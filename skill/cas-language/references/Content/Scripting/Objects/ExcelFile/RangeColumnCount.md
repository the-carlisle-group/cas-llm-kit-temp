# RangeColumnCount
Get number of columns in a range definition.

### Syntax
`ExcelFile.RangeColumnCount range`

### Argument
range - CharString 

### Result
Numeric

### Example

```
rs ← CasSession.GetCurrentFile ''
xl ← ExcelFile.New ''
rg ← xl.PutRecordSet rs

rr ← xl.RangeRowCount rg
rr.Show ''

rr ← xl.RangeColumnCount rg
rr.Show ''
```
