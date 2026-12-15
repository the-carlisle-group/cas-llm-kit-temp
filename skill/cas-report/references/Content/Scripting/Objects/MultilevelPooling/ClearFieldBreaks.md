# ClearFieldBreaks
Resets field break information so new breaks can be assigned and Execute ran without having the set other properties.

### Syntax
`MultilevelPooling.ClearFieldBreak emptyString`

### Argument
emptyString

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'STATE' 1
mlp.AddFieldBreak 'RATE' RateRange 
mlp.ClearFieldBreaks ''
mlp.AddFieldBreak 'PROPTYPE⌈' 1
```
