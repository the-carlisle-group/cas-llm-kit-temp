# AllPass
Check if all records pass all the edits.

*This property is instantiated after the Execute method is run.*

### Syntax
`var ← EditSet.AllPass`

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
edit.AllPass.Show ''
```
