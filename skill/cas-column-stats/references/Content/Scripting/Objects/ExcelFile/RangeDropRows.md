# RangeDropRows
Drop rows from beginning or end of the range. Negative count drops from the end.

Drop count must be greater than the number of rows or an error will be given.

### Syntax
`ExcelFile.RangeDropRows range count`

### Argument
range - CharString 

count - Numeric

### Result
CharString

### Example

```
rs ← CasSession.GetCurrentFile ''
xl ← ExcelFile.New ''
rg ← xl.PutRecordSet rs

rr ← xl.RangeDropRows rg 3
rr.Show ''

rr ← xl.RangeDropRows rg (-3)
rr.Show ''

rc ← xl.RangeDropColumns rg 3
rc.Show ''

rc ← xl.RangeDropColumns rg (-3)
rc.Show ''
```
