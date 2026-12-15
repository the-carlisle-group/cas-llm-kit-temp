# GetFieldCodes
Returns the Field Codes for the file.

### Syntax
`RecordSet.GetFieldCodes emptyString`

### Argument
emptyString

### Result
RecordSet

### Example

```
R ← CasSession.GetCurrentFile ''
N ← R.GetFieldCodes ''
```
