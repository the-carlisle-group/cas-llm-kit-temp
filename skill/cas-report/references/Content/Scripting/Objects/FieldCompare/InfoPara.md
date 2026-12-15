# InfoPara
Return an RTFParagraph object that contains brief information of the field comparison. Note that the information of field comparison is only available after the comparison has been executed.

### Syntax
`FieldCompare.InfoPara emptyString`

### Argument
emptySting - CharString

### Result
RTFParagraph

### Example

```
rs ← CasSession.GetCurrentFile ''        
fc ← FieldCompare.New ''        
fc.RecordSet1 ← rs      
fc.RecordSet2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas'        
fc.Key1 ← 'LOANID'        
fc.Key2 ← 'LOANID'       
fc.Compare ''
fc_info ← fc.InfoPara ''
rtf_doc ← RTFDocument.New ''
rtf_doc.Add fc_info
```
