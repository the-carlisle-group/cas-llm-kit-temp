# SetTolerance
Set a tolerance factor on a numeric field for the comparison.

SetTolerance method takes 2 arguments; a numeric field name and a tolerance factor.

### Syntax
`FieldCompare.SetTolerance numfield factor`

### Arguments
numfield - String (literal no object)

factor - Number (literal no object)

### Example

```
rs1 ← CasSession.GetCurrentFile ''            
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas'                   
fc ← FieldCompare.New ''         
fc.RecordSet1 ← rs1         
fc.RecordSet2 ← rs2
fc.Key1 ← 'LOANID'         
fc.Key2 ← 'LOANID'  
fc.SetTolerance 'RATE' 0.0005
fc_rs ← FC.RunDetailRecordSet ''              
fc_rs.Show ''  
```
