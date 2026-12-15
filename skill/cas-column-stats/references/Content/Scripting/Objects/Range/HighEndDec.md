# HighEndDec
Define the decorative text in the highest bucket of the range bucket labels. The value is '>=' by default.

### Syntax
`Range.HighEndDec ← highEndText`

### Argument
highEndText - Literal String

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
