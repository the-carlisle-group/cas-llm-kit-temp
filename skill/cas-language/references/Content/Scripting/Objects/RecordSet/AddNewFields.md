# AddNewFields
Adds new fields "in-place" to the instance RecordsSet. Row comparison is based on the Key property of each RecordSet.

### Syntax
`RecordSet.AddNewFields rs`

### Argument
rs - RecordSet

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile ''
rs2 ← CasSession.GetFile 'c:\temp\somefile.cas'
rs.Key ← 'LOANID'
rs2.Key ← 'LOANID'
rs.AddNewFields rs2
```
