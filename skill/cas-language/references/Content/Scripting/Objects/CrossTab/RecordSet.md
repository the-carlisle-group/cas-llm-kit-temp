# RecordSet
Set data for the executing a cross tabulation table.

### Syntax
`CrossTab.RecordSet  ← data`

### Argument
data - RecordSet

### Example

```
rs ← CasSession.GetCurrentFile ''
ct ← CrossTab.New ''
ct.RecordSet ← rs
ct.ColField ← 'STATE'
ct.RowField ← 'PROPTYPE'
ct.Execute ''
```
