# SelectField
Specify a field selection for comparison. All fields in the RecordSets are included by default. For any specific field selections, SelectField is defined by 2 values; action('Omit or 'Only') and a list of fields separated by commas. When the action is 'Omit', FieldCompare compares all fields except those on the list. If the action is 'Only', only listed fields will be compared.

### Syntax
`CrossTab.SelectField ← action fieldlist`

### Arguments
action - String (Literal - no object)

> 'Omit' or 'Only'

fieldlist - String (Literal - no object)

> 

### Example

```
rs1 ← CasSession.GetCurrentFile ''            
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas'                   
fc ← FieldCompare.New ''         
fc.RecordSet1 ← rs1         
fc.RecordSet2 ← rs2
fc.Key1 ← 'LOANID'         
fc.Key2 ← 'LOANID'  
fc.SelectField←'Omit' 'ILCAP,NEWID,ADDRESS,ROLLBAL' 
fc_rs ← FC.RunSummaryRecordSet ''              
fc_rs.Show ''  
```
### Example

```
rs1 ← CasSession.GetCurrentFile ''            
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas'                   
fc ← FieldCompare.New ''         
fc.RecordSet1 ← rs1         
fc.RecordSet2 ← rs2
fc.Key1 ← 'LOANID'         
fc.Key2 ← 'LOANID'  
fc.SelectField←'Only' 'ILCAP,NEWID,ADDRESS,ROLLBAL'
fc_rs ← FC.RunSummaryRecordSet ''              
fc_rs.Show ''  
```
