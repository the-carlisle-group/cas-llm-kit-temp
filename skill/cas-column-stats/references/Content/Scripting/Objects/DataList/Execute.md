# Execute
Return an RTFTable object, which may then be appended to a RTFDocument object using the AddTable method.

### Result 
RTFTable

### Example

```
crs ← CasSession.GetCurrentFile '' 
crs ← crs.Select 'first 100' '' 
dli ← crs.GetItem '\CAS Items\CAS Report\New Data List' 
dl ← DataList.New '' 
dl.Layout ← dli 
dl.RecordSet ← crs  
dl.ShowTotals ← Boolean.New 1
ro ← dl.Execute ''
ro.Show ''
```
