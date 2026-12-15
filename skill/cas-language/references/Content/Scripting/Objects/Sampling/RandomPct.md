# RandomPct

Generate a random sample of records from a RecordSet.

This method takes one or two arguments to the RandomPct function.

### Syntax
`Sampling.RandomPct percentage [weight]`

### Arguments
percentage - Numeric constant
  > A number between 0 and 100

weight - String constant (optional)
  > A valid field name in the Population Recordset. The field values are used for weighting the percentage. If the field is not a numeric field or does not exist, all records will be weighted equally.

### Result
RecordSet

### Example
```
S1 ← X.RandomPct 10         ⍝ Sample 10% of all records
S2 ← X.RandomPct 10 CURBAL  ⍝ Sample 10% of all records weighted by Current Balance
```
