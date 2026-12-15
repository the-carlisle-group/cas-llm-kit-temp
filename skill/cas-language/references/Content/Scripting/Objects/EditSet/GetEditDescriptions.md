# GetEditDescriptions
Return a collection of edit description.

### Syntax
`EditSet.GetEditDescriptions emptyString`

### Argument
emptyString

### Result
Collection

> Collection of CharString objects representing edit description.

### Example

```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.Execute ''
 desc←edit.GetEditDescriptions ''
 desc.Show ''
 cs ← desc.Item 2
 cs.Show ''
```
