# Show
Show CAS Items using a modal grid. 

Equivalent to doing (CasItems.GetRecordSet '').Show ''

### Syntax
`CasItems.Show emptyString`

### Arguments
emptyString

### Result
N/A

### Example

```
ci ← CasItems.New ''
ci.Show ''

ci ← CasItems.New ''
rs ← ci.GetRecordSet ''
rs.Show ''
```
