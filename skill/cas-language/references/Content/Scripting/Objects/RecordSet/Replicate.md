# Replicate

The Replicate method replicates the rows of the RecordSet in-place based on a replication field and returns a corresponding sequence number field in index-origin zero. The replication field must contain non-negative integers.

### Example

```
S ← R.Replicate 'REP'
```

You can add the resulting sequence number field in one step.

### Example

```
R.AddField 'SEQNUM' (R.Replicate 'REP')
```

When applied to a
