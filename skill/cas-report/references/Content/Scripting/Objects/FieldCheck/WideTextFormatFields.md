# WideTextFormatFields

The WideTextFormatFields property is a CharString object whose value is a comma delimited list of text field(s) with format strings 64 or more characters wide. This property only exists after Execute method has been run.

### Syntax
`result ← FieldCheck.WideTextFormatFields`

### Argument
N/A

### Result
CharString

### Example

```
FC ← FieldCheck.New ''
FC.RecordSet ← CasSession.GetCurrentFile ''
FC.Execute ''
WideFormats ← FC.WideTextFormatFields
```
