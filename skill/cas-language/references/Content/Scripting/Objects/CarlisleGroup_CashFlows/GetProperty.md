# GetProperty
Returns the value of the named cash flow property.

### Syntax
`CarlisleGroup_CashFlows.GetProperty ''`

### Argument
N/A

### Result
Object

### Example

```
cf ← CarlisleGroup_CashFlows.New 'c:\temp\license.json'
cf.SetProperty 'Balance' 209600
bal ← cf.GetProperty 'Balance'
bal.Show ''
```
