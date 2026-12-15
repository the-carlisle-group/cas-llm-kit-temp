# GetComputedYield
Returns the computed yields for the cash flows as a NumericList.

### Syntax
`CarlisleGroup_CashFlows.GetComputedYield ''`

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
cf.SetProperty 'StatedPrice' 100
cf.Execute ''
cy ← cf.GetComputedYield ''
cy.Show ''
```
