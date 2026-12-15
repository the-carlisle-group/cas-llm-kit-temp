# RunRTFTable
Create a RTFTable containing a multilevel pooling table, which can be modified and added to an RTFDocument object.

### Syntax
`MultilevelPooling.RunRTFTable emptyString`

### Argument
emptyString

### Result
RTFTable

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'STATE' 1
mlp.AddFieldBreak 'RATE' RateRange 
rep ← mlp.Execute ''
rtf ← mlp.RunRTFTable ''
```
