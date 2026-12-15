# AddField
Adds a Field to the FieldCheck operation.

### Syntax
`FieldCheck.AddField field`

### Argument
field - Field

### Result
N/A

### Example

```
FC ← FieldCheck.New ''
FC.RecordSet ← CasSession.GetCurrentFile ''
FC.AddField 'CUSIP'
FC.Execute ''
```
