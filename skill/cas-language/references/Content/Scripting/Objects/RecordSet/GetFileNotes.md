# GetFieldTypes
Get file notes.

### Syntax
`RecordSet.GetFieldTypes emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
RS ← CasSession.GetCurrentFile ''
notes ← RS.GetFileNotes ''
notes.Show ''
```
