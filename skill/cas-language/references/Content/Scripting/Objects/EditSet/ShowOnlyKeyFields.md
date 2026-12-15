# ShowOnlyKeyFields
Return all or key fields only. Default is 1.

### Syntax
`EditSet.ShowOnlyKeyFields ← option`

### Argument
option - Boolean

Value|Description
--|--
0|All fields
1|Only the fields specified in the KeyFields property

### Example
```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.ShowOnlyKeyFields ← 1
 edit.Execute ''
```
