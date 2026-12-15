# AddFieldsFromDictionary
Pad the current RecordSet with fields that exist in a Data Dictionary of a different RecordSet. Argument is a RecordSet object.

### Example

```
CRS ← CasSession.GetCurrentFile ''
RS2 ← CasSession.GetFile 'c:\somefile.cas'
CRS.AddFieldsFromDictionary RS2
```
