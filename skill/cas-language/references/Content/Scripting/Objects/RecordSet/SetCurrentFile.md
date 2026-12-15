# SetCurrentFile
Overwrite the current session CAS file with the data from the RecordSet. The current file will not be automatically saved, and SetCurrentFile does not overwrite CAS items.

Use RecordSet.SetTemplate to add or overwrite items in a RecordSet instance.

Use CasItems.Replace to overwrite items in the current CAS session.

### Syntax
`RecordSet.SetCurrentFile ''`

### Argument
emptyString

### Result
N/A

### Example

```
RS←CasSession.GetFile 'C:\GitHub\CAS-Sample-Data\18.2\sample.cas'
RS.SetCurrentFile ''
```
