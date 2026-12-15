# GetDataReference
Returns the Data Reference.

### Syntax
`RecordSet.GetDataReference emptyString`

### Argument
emptyString

### Result
RecordSet

### Example

```
R ← CasSession.GetCurrentFile ''
N ← R.GetDataReference ''
```
