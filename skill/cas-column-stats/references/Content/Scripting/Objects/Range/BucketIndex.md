# BucketIndex
Read-only property in form of a Field object, generated after running Range.ApplyRange method. It contains range index numbers mapping each field value to the appropriate bucket listed in BucketLabels

### Syntax
`Range.BucketIndex`

### Argument
N/A

### Result
Field

### Example

```
RNG.ApplyRange ''
Loans.AddField RNG.BucketIndex
```
