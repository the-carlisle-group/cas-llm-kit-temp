# CalculatePrice
Returns the computed price of the cash flows given a stated yield.

### Syntax
`CarlisleGroup_CashFlows.CalculatePrice ''`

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
cf.SetProperty 'StatedYield' 4.25
cf.Execute ''
price ← cf.CalculatePrice ''
price.Show ''
```
