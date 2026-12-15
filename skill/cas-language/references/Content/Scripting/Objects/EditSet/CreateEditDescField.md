# CreateEditDescField
Create a Field corresponding to the RecordSet to which the EditSet is being applied with the full description rather than just the edit code.

### Syntax
`EditSet.CreateEditDescField fieldName`

### Argument
fieldName - CharString

### Result
Field

### Example

```
current_rs←CasSession.GetCurrentFile ''
edit←EditSet.New ''
edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
edit.RecordSet←current_rs
edit.Execute ''
fld←edit.CreateEditDescField 'EDITDESC'
current_rs.AddField fld
current_rs.Show ''
```
