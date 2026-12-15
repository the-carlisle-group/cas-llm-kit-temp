# Execute
The Execute method evaluates the edits defined in the EditSet layout.

### Syntax
`EditSet.Execute emptyString`

### Argument
emptyString

### Result
N/A

### Example

```
current_rs←CasSession.GetCurrentFile ''
edit←EditSet.New ''
edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
edit.RecordSet←current_rs
edit.Execute ''
```
