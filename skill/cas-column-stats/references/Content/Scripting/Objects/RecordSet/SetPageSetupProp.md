# SetPageSetupProp

Set the basic properties of a CAS Page Setup object. Method takes three arguments

pageSetupName: Is the name of an existing Page Setup object inside the CAS System folder.

propName: can be one of these: 'Company Name' 'Title' 'Subtitle' 'Preparer' 'Address' 'City State Zip' 'Phone' 'Fax' 'Email' 'Web Site'

newValue: is a new CharString value for that property.

### Syntax
`RecordSEt.SetPageSetupProp name prop value`

### Example

```
PID ← CharString.New 'Test PID'
RS ← CasSession.GetCurrentFile ''
RS.SetPageSetupProp 'Strats' 'Title' PID
```
