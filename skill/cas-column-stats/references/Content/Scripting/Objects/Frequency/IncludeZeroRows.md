# IncludeZeroRows
Set whether or not zero rows should be included. Default is 0. 

Zero rows may occur if a Range object is specified.

### Syntax
`Frequency.IncludeZeroRows ← flag`

### Argument
flag - Boolean

### Result
N/A

### Example

```
RS←CasSession.GetCurrentFile ''
F←Frequency.New ''
F.RecordSet←RS
F.IncludeTotals←1
F.IncludeZeroRows ← 1
F.Field←CharString.New 'STATE'
FRS←F.Execute ''
FRS.Show ''
```
