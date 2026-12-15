# SetProperty
Sets the value of a named cash flow property.

### Syntax
`CarlisleGroup_CashFlows.SetProperty ''`

### Argument
N/A

### Result
N/A

### Example

```
cf ← CarlisleGroup_CashFlows.New 'c:\temp\license.json'
cf.SetProperty 'Rate' 5.625
cf.SetProperty 'Balance' 209600
cf.SetProperty 'Term' 360
```
