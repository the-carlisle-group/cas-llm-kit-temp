# ColTotals
Display column total at the end of each column. Default is false.

### Syntax
`CrossTab.ColTotals ← bool`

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
ct.Execute ''
```
