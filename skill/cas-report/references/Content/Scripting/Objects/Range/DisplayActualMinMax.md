# DisplayActualMinMax
Specify the actual lowest and highest field values to be displayed on the range bucket labels instead of LowerLimit and UpperLimit properties.

### Syntax
`Range.DisplayActualMinMax ← showRealMinMax`

### Argument
showRealMinMax - Boolean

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
r.DisplayActualMinMax ← 1
r.ApplyRange ''
```
