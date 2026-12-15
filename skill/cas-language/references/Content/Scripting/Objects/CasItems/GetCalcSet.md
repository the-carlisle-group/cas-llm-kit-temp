# GetCalcSet
Get Calculation Set as a RecordSet.

### Syntax
`CasItems.GetCalcSet CasItem`

### Arguments
CasItem - CharString

> Item path

### Result
RecordSet

### Example

```
rs ← CasItems.GetCalcSet '\CAS Items\Calculation Set\My Calc Set'
rs.Show ''
```
