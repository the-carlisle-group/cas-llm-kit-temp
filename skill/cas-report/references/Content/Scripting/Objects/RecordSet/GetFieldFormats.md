# GetFieldFormats
Get list of all field format strings in the RecordSet.

### Syntax
`RecordSet.GetFieldFormats emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
crs←CasSession.GetCurrentFile ''
fn ← crs.GetFieldNames ''
ff ← crs.GetFieldFormats ''
```
