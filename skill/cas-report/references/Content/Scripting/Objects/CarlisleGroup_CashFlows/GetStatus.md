# GetStatus
Returns the calculation status messages as a StringList.

### Syntax
`CarlisleGroup_CashFlows.GetStatus ''`

### Argument
N/A

### Result
StringList

### Example

```
cf ← CarlisleGroup_CashFlows.New 'c:\temp\license.json'
cf.SetProperty 'Rate' 5.625
cf.SetProperty 'Balance' 209600
cf.SetProperty 'Term' 360
cf.Execute ''
status ← cf.GetStatus ''
status.Show ''
```
