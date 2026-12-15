# ColRange
Set a Range object that applies to ColField.

### Syntax
`CrossTab.ColRange ← range`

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
ct.ColField ← 'LTV' 
ct.ColRange ← r
ct.RowField ← 'STATE' 
ct.Execute '' 
doc ← ct.GetCrossTabDoc '' 
doc.Show ''
```
