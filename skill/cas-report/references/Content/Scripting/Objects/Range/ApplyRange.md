# ApplyRange
Apply ranging to a specified field. By default, the argument to the method is an empty string. However, if supplied, the argument must be a field object. This method can run without returning any result or a Field containing bucket index numbers. In addition there are a few properties generated after running this method; Range.BucketLabel and Range.BucketIndex.

### Syntax
`Range.ApplyRange emptyString`

### Argument
emptyString - CharString

### Result
Field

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
