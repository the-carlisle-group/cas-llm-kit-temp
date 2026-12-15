# NullValue
Numeric value assigned to a null value as a place holder if null value should appear in a CrossTab result. By default, NullValue is set to -99999, which can be set to any number that does not conflict with the data.

### Syntax
`CrossTab.NullValue ← number`

### Argument
number - Numeric

### Example

```
rs ← CasSession.GetCurrentFile ''
ct ← CrossTab.New ''
ct.RecordSet ← rs
ct.ColField ← 'STATE'
ct.RowField ← 'LTV'
ct.NullValue ← -99999
ct.Execute ''
```
