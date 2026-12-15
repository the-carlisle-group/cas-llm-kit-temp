# RangeRowCount
Get number of rows in a range definition.

### Syntax
`ExcelFile.RangeRowCount range`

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
