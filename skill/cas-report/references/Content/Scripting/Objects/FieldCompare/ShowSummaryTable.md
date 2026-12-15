# ShowSummaryTable
Determine whether a summary table appears in the summary report. It is 0 by default.

### Syntax
`FieldCompare.ShowSummaryTable ← bool`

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
rs1 ← CasSession.GetCurrentFile ''        
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas' 
fc ← FieldCompare.New ''        
fc.RecordSet1 ← rs1      
fc.RecordSet2 ← rs2       
fc.Key1 ← 'LOANID'        
fc.Key2 ← 'LOANID' 
fc.ExcludeZero ← 1    
fc.ShowSummaryTable ← 1  
fc_rtf ← fc.RunSummaryRTFDoc ''
```
