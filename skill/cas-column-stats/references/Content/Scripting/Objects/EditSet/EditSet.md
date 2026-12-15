# EditSet
Set an Edit Set item template from a CAS file.

### Syntax
`EditSet.EditSet ← item`

### Argument
item

> Object resulting from CasItems.GetItem.

### Syntax
```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.KeyFields ← 'LOANID,CUSTOMERID'
 edit.Execute ''
```
