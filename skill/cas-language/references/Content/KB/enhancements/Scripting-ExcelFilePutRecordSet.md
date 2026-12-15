# Scripting ExcelFile.PutRecordSet
Method inserts a formatted RecordSet into an Excel sheet. Headers are on the first row. Data Dictionary formats are converted to custom Excel format strings. Dates will be converted to Serial and default CAS Excel display format will be applied. Empty text cells and invalid dates are exported as NULL.

### Example
```
rs ← CasSession.GetCurrentFile'' 
xl ← ExcelFile.New'' 
xl.PutRecordSet rs 
xl.Show''
```
