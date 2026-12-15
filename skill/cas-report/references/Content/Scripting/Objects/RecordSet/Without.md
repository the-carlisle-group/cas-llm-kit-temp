# Without
Method takes a second RecordSet as its argument and produces a RecordSet as its result. The resulting RecordSet contains records in X excluding those that occur in Y. The comparison is based on the Key property of each RecordSet

### Syntax
`RecordSet.Without rs`

### Argument
rs - RecordSet

### Result 
RecordSet

### Example

```
Z ← X.Without Y
```
