# NonZeroWeightedAverage

Return the weighted average value, excluding zero values. The argument must be a NumericList containing weights.

### Syntax
`NumericList.NonZeroWeightedAverage weights`

### Argument
weights - NumericList

### Result
Numeric

### Example

```
N ← NumericList.New 0 1 2 3 4 5
WA ← NumericList.New 1 1 2 2 3
R ← N.NonZeroWeightedAverage WA
```
