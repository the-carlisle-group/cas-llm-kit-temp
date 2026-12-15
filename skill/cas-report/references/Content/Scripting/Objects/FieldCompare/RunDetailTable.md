# RunDetailTable
Return an RTFTable object containing the detailed report of the comparison.

### Syntax
`FieldCompare.RunDetailTable emptyString`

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
fc.SelectField←'Only' 'ILCAP,NEWID,ADDRESS,ROLLBAL'
fc_t ← fc.RunDetailTable ''
```

A warning window will prompt for confirmation when there are more than 50,000 rows generated. This pop-up warning can be suppressed by setting the global-continue-all flag as following;

### Example

```
CasSession.GlobalContinueAll 1
```
