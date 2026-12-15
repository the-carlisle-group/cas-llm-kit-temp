# MatchingRecordCount

Computes the number of matching records between two RecordSet objects, based on the Key property of each RecordSet.

For example, given two RecordSet objects X and Y, if:

### Example

```
Z ← X.MatchingRecordCount Y
```

then Z is a Number object containing the number of records in X found in Y.

Note that this is transitive only if there are no duplicate key values. In other words, if:

### Example

```
Z ← X.MatchingRecordCount Y
W ← Y.MatchingRecordCount X
```

then Z = W only if there are no duplicate key values in X or Y.
