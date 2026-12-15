
# Range

Group a field into specific-sized buckets. After setting required properties and running ApplyRange method, 2 properties are created; BucketLabel and BucketIndex. Range object applies only to a numeric or date field.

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
```
