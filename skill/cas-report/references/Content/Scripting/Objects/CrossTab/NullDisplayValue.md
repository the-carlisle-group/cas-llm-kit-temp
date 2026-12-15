# NullDisplayValue
Text value that replaces any null value in a CrossTab report. Default is -99999.

### Syntax
`CrossTab.NullDisplayValue ← value`

### Argument
value - CharString|Numeric

### Example

```
rs ← CasSession.GetCurrentFile ''
ct ← CrossTab.New ''
ct.RecordSet ← rs
ct.ColField ← 'STATE'
ct.RowField ← 'LTV'
ct.NullValue ← -123
ct.NullDisplayValue ← 'N/A'
ct.Execute ''
```
