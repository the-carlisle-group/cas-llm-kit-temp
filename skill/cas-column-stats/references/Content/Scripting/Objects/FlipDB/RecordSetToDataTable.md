# RecordSetToDataTable

Return a FlipDB DataTable object from a CAS RecordSet object.

### Syntax
`FlipDB.RecordSetToDataTable rs`

### Argument
rs - RecordSet

### Result
DataTable

### Example

```
RS ← CasSession.GetFile''
DT ← CasSession.RecordSetToDataTable RS
```
