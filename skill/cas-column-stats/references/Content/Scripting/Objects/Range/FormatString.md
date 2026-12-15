# FormatString
Define a format string for displaying field values on the BucketLabel.

### Syntax
`Range.FormatString ← fmtStr`

### Argument
fmtStr - Literal String

### Example

```
cs ← CasSession.GetCurrentFile ''
f ← CS.GetField 'RATE'
r ← Range.New ''
r.Field ← f
r.FormatString ← 'F7.3'
r.LowerLimit ← 5
r.UpperLimit ← 8
r.Increment ← 0.25
r.ApplyRange ''
