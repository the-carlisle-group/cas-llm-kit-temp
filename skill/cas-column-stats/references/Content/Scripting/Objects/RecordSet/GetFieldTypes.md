# GetFieldTypes
Get data type for all fields.

### Syntax
`RecordSet.GetFieldTypes emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
crs←CasSession.GetCurrentFile ''
fn ← crs.GetFieldNames ''
ft ← crs.GetFieldTypes ''
```
