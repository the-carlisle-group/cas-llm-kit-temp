# ShowTotals
Set if total line should appear at the end of the data list. Default is true.

### Syntax
`DataList.ShowTotals bool`

### Arguments
bool - Boolean

### Result
Boolean

>Value|Description
>--|--
>0|False
>1|True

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
