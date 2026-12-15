# GetEditStatements
Return a collection of edit statements.

### Syntax
`EditSet.GetEditStatements emptyString`

### Argument
emptyString

### Result
Collection

> Collection of CharString objects representing edit statements.

### Example

```
 current_rs←CasSession.GetCurrentFile ''
 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.Execute ''
 st←edit.GetEditStatements ''
 st.Show ''
 cs ← st.Item 2
 cs.Show ''
```
