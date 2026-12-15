# Key2
A valid field name from the secondary RecordSet. The field must be a text field and is used as a key field. The value of Key2 overwrites the original Key property of RecordSet object assigned as RecordSet2. If the key field used in FieldCompare is not same as the original key field, user may need to re-assign the Key property of the RecordSet object after excuteing FieldCompare.

### Syntax
`FieldCompare.Key2 ← fieldname`

### Argument
fieldname - CharString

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
