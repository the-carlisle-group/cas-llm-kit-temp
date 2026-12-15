# Field

The Field property specifies a Field object.

### Syntax
`Range.Field ← fieldObj`

### Argument
fieldObj - Field

### Example

```
cs ← CasSession.GetCurrentFile ''
f ← CS.GetField 'LTV'
r ← Range.New ''
r.Field ← f
r.FormatString ← 'I5'
r.LowerLimit ← 20
r.UpperLimit ← 80
r.Increment ← 5
r.ApplyRange ''
```
