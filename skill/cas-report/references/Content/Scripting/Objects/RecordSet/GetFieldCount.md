# GetFieldCount
Get the number fields in the RecordSet.

### Syntax
`RecordSet.GetFieldCount emptyString`

### Argument
emptyString

### Result 
Numeric

### Example

```
R ← CasSession.GetCurrentFile '' 
N ← R.GetFieldCount ''
```
