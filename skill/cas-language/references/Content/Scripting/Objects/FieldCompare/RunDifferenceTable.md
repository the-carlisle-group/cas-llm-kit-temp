# RunDifferenceTable
Return an RTFTable object containing numbers of differences between 2 RecordSets on each matched field.

### Syntax
`FieldCompare.RunDifferenceTable emptyString`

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
fc_t ← fc.RunDifferenceTable ''
```
