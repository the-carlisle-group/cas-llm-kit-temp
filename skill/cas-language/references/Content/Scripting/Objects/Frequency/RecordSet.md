# RecordSet
Set data for frequency calculation.

### Syntax
`Frequency.RecordSet ← data`

### Argument
data - RecordSet

### Result 
N/A

### Example

```
F←Frequency.New ''
F.RecordSet←CasSession.GetCurrentFile ''
F.Field←'STATE'
FRS←F.Execute ''
FRS.Show ''
```
