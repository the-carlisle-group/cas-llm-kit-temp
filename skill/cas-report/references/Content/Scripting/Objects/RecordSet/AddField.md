# AddField
Add or overwrite a field in a RecordSet.

Note<sup>1</sup> Field.Name property is used when name argument is not used.

Note<sup>2</sup> Cannot be used with an empty RecordSet. Use RecordSet.AddColumn instead.

### Syntax
`RecordSet.AddField field`

`RecordSet.AddField name field`

`RecordSet.AddField name expression`

### Arguments
field - Field
  > Existing Field object

name - CharString
  > Field name if using an expression or overwrite Field.Name property if a Field object is used.

expression - CharString
  > CAS expression used to calculate or overwrite a field.


### Result

N/A

### Example

Use a Field object

```
R.AddField F
```

Use a Field object and explicitly name the field

```
R.AddField 'CURBAL' F
```

Calculate a new field

```
R.AddField 'INTEREST' 'CURBAL times RATE div 1200'
```
