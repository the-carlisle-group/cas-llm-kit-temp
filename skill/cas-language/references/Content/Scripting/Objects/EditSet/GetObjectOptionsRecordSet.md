# GetObjectOptionsRecordSet
Returns a RecordSet containing the option values for the specified object type.

### Syntax
`EditSet.GetObjectOptionsRecordSet supportedTab`

### Argument
supportedTab - CharString

### Result
RecordSet

### Example

```
rs ← CasSession.GetCurrentFile ''
item ← rs.GetItem '\CAS Items\Edit Set\My Edit Set'
es ← EditSet.New ''
es.EditSet ← item
ors ← es.GetObjectOptionsRecordSet 'Edits'
ors.Show ''
```
