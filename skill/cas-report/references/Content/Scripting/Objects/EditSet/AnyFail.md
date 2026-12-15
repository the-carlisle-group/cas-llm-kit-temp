# AnyFail
Check if one or more edits fails. In other words, this property is 0 if all records pass all edits.

*This property is instantiated after the Execute method is run.*

### Syntax
`var ← EditSet.AnyFail`

### Argument
N/A - ReadOnly

### Result
Boolean

### Example

```
current_rs←CasSession.GetCurrentFile ''
edit←EditSet.New ''
edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
edit.RecordSet←current_rs
edit.Execute ''
edit.AnyFail.Show ''
```
