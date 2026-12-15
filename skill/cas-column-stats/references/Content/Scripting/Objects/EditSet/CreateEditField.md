# CreateEditField
Create a Field corresponding to the RecordSet to which the EditSet is being applied. If the Basis property is set to *Relative*, the Field object will contain the first (if any) edit that applies to the record. If the Basis property is *Absolute*, the Field object will contain every edit code that applies to the record.

Edit codes are automatically defined from '001' to '999', unless the edit description is pre-pended by a user-defined code followed by 2 colons. 

For example: 'UW_LTV95::LTV is greater than 95'

Usually, the resulting Field is added back to the RecordSet for further analysis.

### Syntax
`EditSet.CreateEditField fieldName`

### Argument
fieldName - CharString

### Result
Field

### Example

```
current_rs←CasSession.GetCurrentFile ''
edit←EditSet.New ''
edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
edit.RecordSet←current_rs
edit.Execute ''

fld←edit.CreateEditDescField 'EDITCODES'
current_rs.AddField fld
current_rs.Show ''
```
