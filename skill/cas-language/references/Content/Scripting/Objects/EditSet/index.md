
# EditSet
Applies multiple, logical expressions to a RecordSet.

The EditSet property specifies an Edit Set CAS item. Only the Edit tab expressions and descriptions of are relevant. All other options are explicitly set using properties of the EditSet object.

The Basis property set to *Relative* by default.

### Example

```
current_rs←CasSession.GetCurrentFile ''
edit←EditSet.New ''
edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
edit.RecordSet←current_rs
edit.Execute ''
```
