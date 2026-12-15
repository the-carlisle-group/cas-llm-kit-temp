# HighEndPrefix
Specify whether the decorative text appears before or after the highest bucket label. The value is 1 by default.

### Syntax
`Range.HighEndPrefix ← decPrefix`

### Argument
decPrefix - Boolean

### Example

```
cs ← CasSession.GetCurrentFile ''
nf ← CS.GetField 'LTV'
r ← Range.New ''
r.Field ← nf
r.FormatString ← 'I5'
r.LowerLimit ← 20
r.UpperLimit ← 80
r.Increment ← 5
r.IncludeBound ← 'Lower'
r.HighEndDec ← 'and greater' 
r.HighEndPrefix ← 0
r.ApplyRange ''
```
