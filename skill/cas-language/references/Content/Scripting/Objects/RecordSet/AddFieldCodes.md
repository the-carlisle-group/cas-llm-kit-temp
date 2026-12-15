# AddFieldCodes
Add field codes and description to a RecordSet. The argument to this method requires 2 or 3 items:

### Syntax
`RecordSet.AddFieldCodes name description codes`

`RecordSet.AddFieldCodes name recordSet`

### Arguments
name          - CharString

descriptions  - StringList

codes         - StringList

### Result
N/A

### Example

```
R ← RecordSet.New ''
R.AddTextField 'NAME' ''
R.AddTextField 'COLOR' ''
R.AddTextField 'SIZE' ''
R.AddFieldCodes 'COLOR' 'Red,Blue,Green' 'R,B,G'
R.AddFieldCodes 'SIZE' (R2.Select '' 'DESC,CODE')
```
