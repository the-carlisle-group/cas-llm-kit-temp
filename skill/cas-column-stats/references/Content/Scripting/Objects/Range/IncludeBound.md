# IncludeBound
Specify how bounds in buckets are handled in a range. 

The property is set to 'Upper' by default, the data in each bucket can only be greater than the lower bound and less than or equal to the upper bound (L < X <= U).

When the property value is set to 'Lower', the data in each bucket must be greater than or equal to the lower bound and strictly less than the upper bound (L \<= X \< U). 

### Syntax
`Range.IncludeBound ← bound`

### Argument
bound - Literal String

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
r.ApplyRange ''
```
