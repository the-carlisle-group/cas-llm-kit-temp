# LowEndDec
Define the decorative text in the lowest bucket of the range bucket labels. The value is '<=' by default.

### Syntax
`Range.LowEndDec ← lowEndText`

### Argument
lowEndText - Literal String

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
