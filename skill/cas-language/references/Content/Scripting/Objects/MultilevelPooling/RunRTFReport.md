# RunRTFReport
Returns an RTFDocument object containing a multilevel pooling table.

### Syntax
`MultilevelPooling.RunRTFReport emptyString`

### Argument
emptyString

### Result
RTFDocument

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'STATE' 1
mlp.AddFieldBreak 'RATE' RateRange 
rep ← mlp.Execute ''
rtf ← mlp.RunRTFReport ''
```
