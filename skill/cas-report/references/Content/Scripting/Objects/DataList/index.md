
# DataList
Produce a list of records from a RecordSet formatted for reporting.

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
