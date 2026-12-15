# SetEdits
Override template Edits tab. EditSet property must be set before running. 

Input RecordSet required fields Text fields; ONOFF (Optional), EXPRESSION, DESCRIPTION, and FIELDS.

### Syntax
`RecordSet.SetEdits edits`

### Argument
edits - RecordSet

### Result
N/A

### Example

```
 edits_rs←RecordSet.New ''

 edits_exp←StringList.New ''
 edits_exp.AddString 'not okdate MTDATE'
 edits_exp.AddString 'blank NAME'
 edits_exp.AddString 'not okzip ZIP STATE'
 edits_field←edits_exp.ToField ''
 edits_field.Name←'EXPRESSION'
 edits_rs.AddColumn edits_field

 edits_desc←StringList.New ''
 edits_desc.AddString 'Bad maturity date'
 edits_desc.AddString 'Missing name'
 edits_desc.AddString 'Invalid zip'

 edits_rs.AddField 'DESCRIPTION'(edits_desc.ToField '')
 edits_rs.AddTextField 'FIELDS' ''

 current_rs←CasSession.GetCurrentFile ''

 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.SetEdits edits_rs
 xl←edit.RunExcelReport 0
 xl.Show ''
```
