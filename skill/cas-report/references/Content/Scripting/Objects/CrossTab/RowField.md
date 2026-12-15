# RowField
Field used to generate row buckets.

### Syntax
`CrossTab.RowField  ← field`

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
