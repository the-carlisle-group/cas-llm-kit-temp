# GetFieldNames
Get list of all field names in the RecordSet.

### Syntax
`RecordSet.GetFieldNames emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
crs←CasSession.GetCurrentFile '' 
fl ← crs.GetFieldNames ''
```
