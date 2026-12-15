# LowerBoundByIndex
Get a lower bound value at a specific bucket. This method can only be called after running Range.ApplyRange method.

### Syntax
`Range.LowerBoundByIndex index`

### Argument
index - Numeric

### Result
Numeric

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
bound ← r.LowerBoundByIndex 3
```
