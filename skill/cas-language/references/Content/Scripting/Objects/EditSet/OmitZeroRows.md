# OmitZeroRows
This property specifies whether or not zero rows are omitted from the Edit Set Summary Report. Defaults to 0.

### Syntax
`EditSet.OmitZeroRows ← option`

### Argument
option - Boolean

Value|Description
--|--
0|Include zero rows
1|Omit zero rows

### Example
```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.OmitZeroRows ← 1
 edit.Execute ''
```
