# RunDetailRecordSet
Return a RecordSet object containing the detailed result of the field comparison. File names of RecordSet1 and RecordSet2 are used for field names in the output RecordSet. 

### Syntax
`FieldCompare.RunDetailRecordSet emptyString`

### Argument
emptySting - CharString

### Result
RecordSet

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
fc_rs ← fc.RunDetailRecordSet ''
```

A warning window will prompt for confirmation when there are more than 50,000 rows generated. This pop-up warning can be suppressed by setting the global-continue-all flag as following;

### Example

```
CasSession.GlobalContinueAll 1
```
