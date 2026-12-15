# ToField
Convert StringList to a Field object.

### Syntax
`StringList.ToField emptyString`

### Argument
emptyString

### Result
Field

### Example

```
 edits_exp←StringList.New ''
 edits_exp.AddString 'not okdate MTDATE'
 edits_exp.AddString 'blank NAME'
 edits_exp.AddString 'not okzip ZIP STATE'
 edits_field←edits_exp.ToField ''
 edits_field.Show ''
```
