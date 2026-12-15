# GetStats
Return Column Stats tab. EditSet property must be set before running.

### Syntax
`EditSet.GetStats emptyString`

### Argument
emptyString

### Result
RecordSet

### Example

```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 stats ← edit.GetStats ''
 stats.Show ''
```
