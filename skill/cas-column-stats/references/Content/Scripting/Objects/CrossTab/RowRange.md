# RowRange
Set the Range object which applies to RowField.

### Syntax
`CrossTab.RowRange  ← range`

### Argument
range - Range

### Example

```
rs ← CasSession.GetCurrentFile '' 
 
r ← Range.New '' 
r.LowerLimit ← 0 
r.UpperLimit ← 100 
r.Increment ← 10 
 
ct ← CrossTab.New '' 
ct.RecordSet ← rs 
ct.ColField ← 'STATE' 
ct.RowField ← 'LTV' 
ct.RowRange ← r
ct.Execute '' 
doc ← ct.GetCrossTabDoc '' 
doc.Show ''
```
