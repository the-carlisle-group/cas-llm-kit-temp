# RecordSet2
Secondary RecordSet object for the field comparison. This property must be specified before running any method.

### Syntax
`FieldCompare.RecordSet2 ← data`

### Argument
data - RecordSet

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
