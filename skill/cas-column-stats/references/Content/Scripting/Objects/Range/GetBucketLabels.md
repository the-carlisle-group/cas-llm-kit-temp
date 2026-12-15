# GetBucketLabels
Generate a RecordSet object containing 3 fields:

- LABEL - Bucket labels
- LOW - Lowest value of each bucket
- HIGH - highest value of each bucket 

### Syntax
`Range.GetBucketLabels emptyString`

### Argument
emptyString

### Result
RecordSet

### Sample

```
RngBuckets ← RNG.GetBucketLabels ''
RngBuckets.Show ''
```
