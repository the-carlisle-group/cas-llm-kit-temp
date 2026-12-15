# GetFieldNames
Get index of a field in a RecordSet.

Index origin start at 0 (zero). Result of -1 indicates the field is not found.

### Syntax
`RecordSet.GetFieldIndex fieldName`

### Argument
fieldName - CharString

### Result
Numeric

### Example

```
crs ← CasSession.GetCurrentFile '' 
name ← CharString.New 'STATE'
index ← crs.GetFieldIndex name

:If index.Lt 0
   CasSession.MessageBox 'Not found!'
:Else
   CasSession.MessageBox 'Field Exists!'
:EndIf
```
