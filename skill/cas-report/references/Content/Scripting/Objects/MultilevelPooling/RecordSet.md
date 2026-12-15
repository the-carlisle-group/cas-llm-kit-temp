# RecordSet
The RecordSet property specifies a RecordSet object with data.

### Syntax
`MultilevelPooling.RecordSet ← rs`

### Argument
rs - RecordSet

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
```
