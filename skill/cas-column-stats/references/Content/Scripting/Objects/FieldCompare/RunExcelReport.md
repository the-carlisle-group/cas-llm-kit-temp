# RunExcelReport
Produce an ExcelFile containing the summary and detailed information.

### Syntax
`FieldCompare.RunExcelReport emptyString`

### Argument
emptySting - CharString

### Result
ExcelFile

### Example

```
rs1 ← CasSession.GetCurrentFile ''        
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas' 
fc ← FieldCompare.New ''        
fc.RecordSet1 ← rs1      
fc.RecordSet2 ← rs2       
fc.Key1 ← 'LOANID'        
fc.Key2 ← 'LOANID' 
fc.ExcludeZero ← 1    
xl ← fc.RunExcelReport ''
```
