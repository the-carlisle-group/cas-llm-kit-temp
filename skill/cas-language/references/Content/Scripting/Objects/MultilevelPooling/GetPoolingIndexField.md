# GetPoolingIndexField
Creates a field object containing index numbers corresponding to the position of the Multilevel Pooling report output. 

### Syntax
`MultilevelPooling.GetPoolingIndexField emptyString`

### Argument
emptyString

### Result
Field

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'STATE' 1
mlp.AddFieldBreak 'RATE' RateRange 
mlp.Execute ''
MLPIdxField ← mlp.GetPoolingIndexField ''
```
