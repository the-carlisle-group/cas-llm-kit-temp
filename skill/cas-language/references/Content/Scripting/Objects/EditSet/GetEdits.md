# GetEdits
Return Edits tab as a RecordSet. EditSet property must be set before running. 

### Syntax
`EditSet.GetEdits emptyString`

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

 edits←edit.GetEdits ''
 edits.Show ''
```
