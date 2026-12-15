# SetFileNotes
Sets the file notes.

### Syntax
`RecordSet.SetFileNotes notes`

### Argument
notes - StringList

### Result
N/A

### Example

```
RS ← CasSession.GetCurrentFile ''
notes ← RS.GetFileNotes ''
notes.Show ''

notes.Add 'test'
notes.Add ''
notes.Add 'more text'
RS.SetFileNotes notes
RS.SetCurrentFile ''
```
