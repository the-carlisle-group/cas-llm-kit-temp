# ColStats
Set Column Statistics for an object.

### Syntax
`EditSet.ColStats ← item`

### Argument
item

> Object resulting from CasItems.GetItem.

### Example

```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.ColStats ← current_rs.GetItem '\System Folders\Column Statistics\Edit Set Stats'
 edit.Execute ''
```
