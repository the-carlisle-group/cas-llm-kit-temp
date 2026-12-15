# AddFieldsFromReference

Pad the current RecordSet with fields that exist in the Data Reference of a different RecordSet. Arguemnt is a RecordSet object.

### Example

```
CRS ← CasSession.GetCurrentFile ''
RS2 ← CasSession.GetFile 'c:\somefile.cas'
CRS.AddFieldsFromReference RS2
```
