# FromToDec
Define the decorative text between lower bounds and upper bounds in range bucket labels. The value is '-' by default.

### Syntax
`Range.FromToDec ← fromTo`

### Argument
fromTo - Literal String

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
r.FromToDec ← 'To'
r.ApplyRange ''
```
