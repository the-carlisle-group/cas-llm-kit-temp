# KeepZeroColumns
Display columns with all blank values. Default is true.

### Syntax
`CrossTab.KeepZeroColumns ← bool`

### Arguments
bool - Boolean

### Result
Boolean

>Value|Description
>--|--
>0|False
>1|True

### Example

```
rs ← CasSession.GetCurrentFile ''
ct ← CrossTab.New ''
ct.RecordSet ← rs
ct.ColField ← 'STATE'
ct.RowField ← 'PROPTYPE'
ct.KeepZeroColumns ← 0
ct.Execute ''
```
