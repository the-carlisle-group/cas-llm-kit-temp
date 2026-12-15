# CountMatchingRecords
Return a total number of records that have different field values between the primary RecordSet and the secondary RecordSet. 

### Syntax
`FieldCompare.CountRecordWithChanges emptyString`

### Argument
emptySting - CharString

### Result
Numeric

### Example

```
rs1 ← CasSession.GetCurrentFile '' 
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas'        
fc ← FieldCompare.New ''        
fc.RecordSet1 ← rs1      
fc.RecordSet2 ← rs2         
fc.Key1 ← 'LOANID'        
fc.Key2 ← 'LOANID'       
        
count ← fc.CountRecordWithChanges ''  
```
