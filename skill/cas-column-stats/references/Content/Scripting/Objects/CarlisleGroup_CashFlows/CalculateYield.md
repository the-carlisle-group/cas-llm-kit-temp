# CalculateYield
Returns the computed yield of the cash flows given a stated price.

### Syntax
`CarlisleGroup_CashFlows.CalculateYield ''`

### Argument
N/A

### Result
Numeric

### Example

```
cf ← CarlisleGroup_CashFlows.New 'c:\temp\license.json'
cf.SetProperty 'Rate' 5.625
cf.SetProperty 'Balance' 209600
cf.SetProperty 'Term' 360
cf.SetProperty 'StatedPrice' 100
cf.Execute ''
yield ← cf.CalculateYield ''
yield.Show ''
```
