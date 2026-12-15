# GetPoolingRecordSet
Generates a MultiLevel Pooling RecordSet. Result contains an index field, MLP_INDEX, which begins at 1. If included, sub-total and grand total rows are marked as 0.  

### Argument
emptyString

### Result
RecordSet

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'RATETYPE' 1
mlp.AddFieldBreak 'PROPTYPE' ¯1
mlp.AddFieldBreak 'STATE'
mlp.SetTop 'STATE' 5 'CURBAL' 'Other States'
mlp_rs ← mlp.GetPoolingRecordSet ''     
```
