
# RunExcelReport
RunExcelReport method produces an excel report consisted of summary and detail information.

### Syntax
`EditSet.RunExcelReport *OutputType*`

### Arguments
OutputType - Boolean

Value|Description
--|--
0|Summary
1|Details

### Result
ExcelFile

### Example

```
current_rs ← CasSession.GetCurrentFile ''
compare_rs ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 7.0 Samples and Exercises\Samples\sample2.cas'
item ← current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
es ← EditSet.New ''
es.EditSet ← item
es.RecordSet ← compare_rs
xl ← es.RunExcelReport 1
xl.Show ''
```
