
# Intersection
Intersection method takes a second RecordSet as its argument to produce a RecordSet as its result. The resulting RecordSet is composed of records that occur in both X and Y. If a record occurs multiple times in X, and it also occurs in Y, the record will occur multiple times in Z. The comparison is based on the Key property of each RecordSet.

### Syntax
`RecordSet.Intersection rs`

### Argument
rs - RecordSet

### Result 
RecordSet

### Example

```
Z←X.Intersection Y
```
