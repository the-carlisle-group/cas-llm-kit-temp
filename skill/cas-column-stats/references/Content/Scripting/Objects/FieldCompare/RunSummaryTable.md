# RunSummaryTable

Returns an RTFTable object containing the summary information as the results of evaluating the specified summary expressions on both record sets before and after matching.

### Syntax
`FieldCompare.RunSummaryTable emptyString`

### Argument
emptySting - CharString

### Result
RTFTable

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
fc_t ← fc.RunSummaryTable ''
rtf_doc ← RTFDocument.New ''
rtf_doc.Add fc_t
```
