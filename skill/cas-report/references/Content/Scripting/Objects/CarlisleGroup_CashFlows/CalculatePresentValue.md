# CalculatePresentValue
Returns the present value of the cash flows.

### Syntax
`CarlisleGroup_CashFlows.CalculatePresentValue ''`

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
pv ← cf.CalculatePresentValue ''
pv.Show ''
```
