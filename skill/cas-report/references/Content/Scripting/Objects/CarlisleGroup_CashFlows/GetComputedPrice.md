# GetComputedPrice
Returns the computed prices for the cash flows as a NumericList.

### Syntax
`CarlisleGroup_CashFlows.GetComputedPrice ''`

### Argument
N/A

### Result
NumericList

### Example

```
cf ← CarlisleGroup_CashFlows.New 'c:\temp\license.json'
cf.SetProperty 'Rate' 5.625
cf.SetProperty 'Balance' 209600
cf.SetProperty 'Term' 360
cf.SetProperty 'StatedYield' 4.25
cf.Execute ''
cp ← cf.GetComputedPrice ''
cp.Show ''
```
