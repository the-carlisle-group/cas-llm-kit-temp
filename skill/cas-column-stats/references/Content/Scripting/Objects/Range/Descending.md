# Descending
Define the order of range buckets. The property is set to 0 by default for the range buckets to appear in ascending order. 

### Syntax
`Range.Descending ← sortDown`

### Argument
sortDown - Boolean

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
r.Descending ← 1
r.ApplyRange ''
```
