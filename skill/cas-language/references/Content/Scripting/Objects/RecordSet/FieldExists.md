# FieldExists
Check if field exists.

### Syntax
`RecordSet.FieldExists fieldName`

### Argument
fieldName - CharString

### Result
Numeric

### Example

```
crs ← CasSession.GetCurrentFile '' 
name ← CharString.New 'STATE'
e ← crs.FieldExists name

:If e
   CasSession.MessageBox 'Field Exists!' 
:Else
   CasSession.MessageBox 'Not found!'
:EndIf
```
