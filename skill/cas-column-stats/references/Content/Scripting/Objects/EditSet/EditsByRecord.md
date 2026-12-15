# EditsByRecord
Return a RecordSet for all or specific edit result.

If the argument is an Integer i, this method returns a RecordSet containing the edits that apply to the iTh record. 

The resulting RecordSet contains three columns with the record key, edit code, and edit description.

If the argument to the method is void (''), the method returns a Collection of RecordSets, one for each record.

*KeyFields property must defined.*

### Syntax
`EditSet.EditsByRecord emptyString`

`EditSet.EditsByRecord recordIndex`

### Argument
emptyString

>Return a Collection of RecordSet representing each edit.
>This can be a potentially slow operation based on the number of records.

recordIndex - Numeric

>Return a RecordSet for an individual record.

### Result
Collection | RecordSet

### Example

```
current_rs←CasSession.GetCurrentFile ''
edit←EditSet.New ''
edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
edit.RecordSet←current_rs
edit.KeyFields←'LOANID'
edit.Execute ''
rs←edit.EditsByRecord 1
rs.Show ''
rsc←edit.EditsByRecord ''
(rsc.Item 0).Show ''
```
