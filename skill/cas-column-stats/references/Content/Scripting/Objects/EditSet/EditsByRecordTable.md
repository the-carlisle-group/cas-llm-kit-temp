# EditsByRecordTable
Return result in single RecordSet.

Result contains KeyFields and ERRORCODE and ERRORDESC.

KeyFields property must defined.

### Syntax
`EditSet.EditsByRecordTable emptyString`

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
 edit.KeyFields←'LOANID'
 edit.Execute ''

 rs←edit.EditsByRecordTable ''
 rs.Show ''
```
