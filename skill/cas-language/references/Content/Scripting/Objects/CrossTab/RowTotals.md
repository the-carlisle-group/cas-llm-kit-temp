# RowTotals
Display row total at the end of each row. Default is false.

### Syntax
`CrossTab.RowTotals  ← bool`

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
ct.ColTotals ← 1
ct.RowField ← 'PROPTYPE'
ct.RowTotals ← 1
ct.Execute ''
```
