# AddColumn
Add a new column to a RecordSet without regard to a Key Field. It is most useful when adding a column to an empty RecordSet.

### Syntax
`RecordSet.AddColumn newField`

### Argument
newField - Field

### Result
N/A

### Example

```
 edits_exp←StringList.New ''
 edits_exp.AddString 'not okdate MTDATE'
 edits_exp.AddString 'blank NAME'
 edits_exp.AddString 'not okzip ZIP STATE'
 edits_field←edits_exp.ToField ''
 edits_field.Name←'EDITS'

 edits_rs←RecordSet.New ''
 edits_rs.AddColumn edits_field
 edits_rs.Show ''
```
