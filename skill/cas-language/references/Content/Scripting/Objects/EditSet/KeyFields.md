# KeyFields
Specifies a comma separated list of the fields to used on record detail reports.

### Syntax
`EditSet.KeyFields ← fields`

### Argument
fields - CharString

### Syntax
```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.KeyFields ← 'LOANID,CUSTOMERID'
 edit.Execute ''
```
