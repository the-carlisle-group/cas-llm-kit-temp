# RunSummaryRTFDoc
Return an RTFDocument object containing a summary report

### Syntax
`FieldCompare.RunSummaryRTFDoc emptyString`

### Argument
emptySting - CharString

### Result
RTFDocument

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
fc.SetColStats RS.GetItem '\System Folders\Column Statistics\Sample #2'
rtf_doc ← fc.RunSummaryRTFDoc ''
```
