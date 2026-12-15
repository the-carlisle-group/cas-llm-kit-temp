# GetEditCodes
Return a Collection of edit codes.

Edit codes are automatically defined from '001' to '999', unless the edit description is pre-pended by a user-defined code followed by 2 colons.

### Syntax
`EditSet.GetEditCodes emptyString`

### Argument
emptyString

### Result
Collection

> Collection of CharString objects representing edit codes.

### Example

```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.Execute ''
 codes←edit.GetEditCodes ''
 codes.Show ''
 cs ← codes.Item 2
 cs.Show ''
```
