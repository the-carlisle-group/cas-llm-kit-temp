# AddFieldBreak
Add new field break.

### Syntax
`MultilevelPooling.AddFieldBreak field [range] [subtotal]`

### Arguments
field - CharString

[range] - Range

[subtotal] - Boolean

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'STATE' 1
mlp.AddFieldBreak 'RATE' RateRange 
```
