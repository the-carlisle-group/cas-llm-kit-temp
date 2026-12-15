# Compare

Operate the comparison procedure. This method does not return an result. It generates MatchingRecords and RecordWithChanges properties.

### Syntax
`FieldCompare.Compare emptyString`

### Argument
emptySting - CharString

### Result
N/A

### Example

```
rs1 ← CasSession.GetCurrentFile ''        
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas' 
fc ← FieldCompare.New ''        
fc.RecordSet1 ← rs1      
fc.RecordSet2 ← rs2       
fc.Key1 ← 'LOANID'        
fc.Key2 ← 'LOANID'       
fc.Compare ''
```
