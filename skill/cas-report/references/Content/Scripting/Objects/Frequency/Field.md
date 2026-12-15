# Field
Set the name of the field to operate on.

### Syntax
`Frequency.Field ← name`

### Argument
name - CharString

### Result
N/A

### Example

```
RS←CasSession.GetCurrentFile ''
F←Frequency.New ''
F.RecordSet←RS
F.IncludeTotals←1
F.Field←CharString.New 'STATE'
FRS←F.Execute ''
FRS.Show ''
```
