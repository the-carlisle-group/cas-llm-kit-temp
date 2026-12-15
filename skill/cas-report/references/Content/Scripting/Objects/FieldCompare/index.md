
# FieldCompare

Compare and verify differences between 2 RecordSet objects. The following properties must be set before running any method; RecordSet1, RecordSet2, Key1 and Key2. MatchingRecords and RecordsWithChanges are generated after running Compare method. 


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
fc.Compare ''
matchcount ← fc.CountMatchingRecords ''    
```
