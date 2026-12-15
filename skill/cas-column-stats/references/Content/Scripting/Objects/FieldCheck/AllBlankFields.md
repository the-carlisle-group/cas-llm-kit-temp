# AllBlankFields

The AllBlankFields property is a CharString object whose value is a comma delimited list of text field(s) where all values are blank (empty or all spaces). This property only exists after Execute method has been run.

### Syntax
`result ← FieldCheck.AllBlankFields`

### Argument
N/A

### Result
CharString

### Example

```
FC ← FieldCheck.New ''
FC.RecordSet ← CasSession.GetCurrentFile ''
FC.Execute ''
AllBlank ← FC.AllBlankFields
```
