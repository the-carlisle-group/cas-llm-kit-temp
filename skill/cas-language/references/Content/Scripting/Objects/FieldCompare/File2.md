# File2
Name identifies RecordSet2. By default, it is the original file name of the RecordSet2 and appears in information within FieldCompare reports. Reassigning a new value to File2 allows the user to refer to RecordSet2 as a different name than the original file name.

### Syntax
`FieldCompare.File2 ← name`

### Argument
name - CharString

### Example

```
rs1 ← CasSession.GetCurrentFile '' 
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas'          
fc ← FieldCompare.New ''        
fc.RecordSet1 ← rs1  
fc.File1 ← 'Primary'     
fc.RecordSet2 ← rs2    
fc.File2 ← 'Secondary'     
fc.Key1 ← 'LOANID'        
fc.Key2 ← 'LOANID'       
fc.Compare ''
```
