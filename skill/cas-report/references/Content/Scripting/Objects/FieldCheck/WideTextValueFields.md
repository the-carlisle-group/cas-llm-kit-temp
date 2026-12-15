# WideTextValueFields

The WideTextValueFields property is a CharString object whose value is a comma delimited list of text field(s) with data values 64 or more characters wide. This property only exists after Execute method has been run.

### Syntax
`result ← FieldCheck.WideTextValueFields`

### Argument
N/A

### Result
CharString

### Example

```
FC ← FieldCheck.New ''
FC.RecordSet ← CasSession.GetCurrentFile ''
FC.Execute ''
WideValues ← FC.WideTextValueFields
```
