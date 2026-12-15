# Increment
Specifies the bucket size in the range. If Increment is set to a single number, a field will be grouped into equal-sized buckets from starting point to the ending point.

To group a field to unequal-sized buckets, simply set Increment to a custom range or a list of break points separated by commas: '10, 30, 60, 80'   
To set different bucket sizes for different sections in the range, state a starting point to the ending point by bucket size: '0 to 50 by 10, 60 to 80 by 5'

For a date field, Increment may be set to 'Day', 'Month', 'Quarter', 'Semi Annual', or 'Year'.

### Syntax
`Range.Increment ← bucketSize`

`Range.Increment ← breakpoints`

### Argument
bucketSize - Literal Number

breakpoints - Literal string

### Example
Regular range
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
Custom range
```
cs ← CasSession.GetCurrentFile ''
nf ← CS.GetField 'LTV'
r ← Range.New ''
r.Field ← nf
r.FormatString ← 'I5'
r.Increment ← '0 to 50 by 10, 60, 70, 75 to 95 by 5'
r.ApplyRange ''
```
Date range
```
cs ← CasSession.GetCurrentFile ''
df ← CS.GetField 'MTDATE'
r ← Range.New ''
r.Field ← df
r.LowerLimit ← 20250101
r.UpperLimit ← 20501231
r.Increment ← 'Quarter'
r.ApplyRange ''
