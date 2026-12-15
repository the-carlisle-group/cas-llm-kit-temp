# ColField
Set the name of a field, whose buckets appears in a form of columns.

### Syntax
`CrossTab.ColField ← field`

### Argument
field - CharString

### Example

```
rs ← CasSession.GetCurrentFile ''
ct ← CrossTab.New ''
ct.RecordSet ← rs
ct.ColField ← 'STATE'
ct.RowField ← 'PROPTYPE'
ct.Execute ''
```
