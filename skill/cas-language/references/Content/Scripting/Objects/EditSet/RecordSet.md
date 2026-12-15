# RecordSet
The RecordSet property specifies a RecordSet object.

### Syntax 
`EditSet.RecordSet ← records`

### Argument
records - RecordSet

### Syntax
```
current_rs←CasSession.GetCurrentFile ''
edit←EditSet.New ''
edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
edit.RecordSet←current_rs
edit.ShowOnlyKeyFields ← 1 
edit.Execute ''
```
