# GetCashFlowDetails
Returns a RecordSet containing the detailed cash flow schedule.

### Syntax
`CarlisleGroup_CashFlows.GetCashFlowDetails ''`

### Argument
N/A

### Result
RecordSet

### Example

```
cf ← CarlisleGroup_CashFlows.New 'c:\temp\license.json'
cf.SetProperty 'Rate' 5.625
cf.SetProperty 'Balance' 209600
cf.SetProperty 'Term' 360
cf.Execute ''
cfdt ← cf.GetCashFlowDetails 0
cfdt.Show ''
```
