# LowEndPrefix
Specify whether the decorative text appears before or after the lowest bucket label. The value is 1 by default.

### Syntax
`Range.LowEndPrefix ← decPrefix`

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
r.LowEndDec ← 'and less' 
r.LowEndPrefix ← 0
r.ApplyRange ''
```
