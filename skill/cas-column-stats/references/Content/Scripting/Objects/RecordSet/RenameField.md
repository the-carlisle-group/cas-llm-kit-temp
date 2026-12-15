# RenameField

Renames a field in a RecordSet.

### Syntax
`RecordSet.RenameField oldName newName`

### Arguments
oldName - CharString

>The current name of the field to rename. If the field does not exist, an error is signaled with the actual field name (e.g., "Invalid field name: OBLIGOR99")

newName - CharString

>The new name for the field.

### Result
N/A

### Example

```
RS ← CasSession.GetCurrentFile ''
RS.RenameField 'LOANID' 'ALT_LOANID'
```
