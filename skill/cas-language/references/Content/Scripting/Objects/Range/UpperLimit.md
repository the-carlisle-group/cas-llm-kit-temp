# UpperLimit
Specify the ending point of the range. The numeric value for this property should be higher than the starting point of the range.  If not specified, Range object uses the highest value of the range field. To set UpperLimit for a date field, the values should be in YYYYMMDD format.

### Syntax
`Range.UpperLimit ← endPoint`

### Argument
endPoint - Literal Number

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
r.ApplyRange ''
```

```
cs ← CasSession.GetCurrentFile ''
df ← CS.GetField 'MTDATE'
r ← Range.New ''
r.Field ← df
r.LowerLimit ← 20250101
r.UpperLimit ← 20501231
r.Increment ← 'Quarter'
r.ApplyRange ''
```
