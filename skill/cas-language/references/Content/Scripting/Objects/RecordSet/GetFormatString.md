# GetFormatString
Get the format string of a field.

### Syntax
`RecordSet.GetFormatString fieldName`

### Argument
fieldName - CharString

### Result
CharString

### Example

```
F ← CharString.New 'LOANID'
RS ← CasSession.GetCurrentFile ''
FMT ← RS.GetFormatString F
```
