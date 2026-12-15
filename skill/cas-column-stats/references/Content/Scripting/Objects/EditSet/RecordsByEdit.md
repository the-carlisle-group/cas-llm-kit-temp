# RecordsByEdit
Return a Collection of RecordSets, with one item for each edit. Each RecordSet contains the records that fall under the corresponding error. The fields provided for each RecordSet are determined by the KeyFields property, the fields actually referenced in the edit statement, and the Fields List column of the Edit Set layout.

You can restrict the field detail to only those fields specified in the KeyFields property by setting the ShowKeyFieldsOnly property to 1.

KeyFields property must defined.

### Syntax
`EditSet.RecordsByEdit emptyString`

### Argument
emptyString

### Result
Collection

> Collection of RecordSets

### Example

```
 current_rs←CasSession.GetCurrentFile ''

 edit←EditSet.New ''
 edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
 edit.RecordSet←current_rs
 edit.KeyFields←'STATE'
 edit.Execute ''

 rs←edit.RecordsByEdit ''
 (rs.Item 2).Show ''
```
