# PutRecordSet
Inserts RecordSet data with a header using the Data HashMap for data formatting.

- Blank text values result in null cells.

- Invalid dates result in null cells.


### Syntax
`ExcelFile.PutRecordSet rs`

### Argument
rs - RecordSet

### Result
CharString - String description of the UsedRange by the data.

### Example

```
rs ← CasSession.GetCurrentFile ''
xl ← ExcelFile.New ''
xl.PutRecordSet rs
xl.Show ''
```
