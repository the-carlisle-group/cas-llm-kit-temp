# IncludeTotals
Set whether or not totals should be included. Default is 0.

### Syntax
`Frequency.IncludeTotals ← totals`

### Argument
totals - Boolean

### Result 
N/A

### Example

```
RS←CasSession.GetCurrentFile ''
F←Frequency.New ''
F.RecordSet←RS
F.IncludeTotals←1
F.Field←'STATE'
FRS←F.Execute ''
FRS.Show ''
```
