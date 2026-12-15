# AllZeroFields

The AllZeroFields property is a CharString object whose value is a comma delimited list of numeric or date field(s) where all values are zero. This property only exists after Execute method has been run.

### Syntax
`result ← FieldCheck.AllZeroFields`

### Argument
N/A

### Result
CharString

### Example

```
FC ← FieldCheck.New ''
FC.RecordSet ← CasSession.GetCurrentFile ''
FC.Execute ''
AllZero ← FC.AllZeroFields
```
