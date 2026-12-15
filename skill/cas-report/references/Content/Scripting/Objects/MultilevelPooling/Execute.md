# Execute
Produces a multilevel pooling table.

### Syntax
`MultilevelPooling.Execute emptyString`

### Argument
emptyString

### Result
RecordSet

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'STATE' 1
mlp.AddFieldBreak 'RATE' RateRange 
rep ← mlp.Execute ''
```
