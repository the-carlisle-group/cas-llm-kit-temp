# GetRecordSet

Returns a RecordSet object containing the name, type, path, fully qualified name and the file object index of each item.

Example:

### Example

```
R ← CasSession.GetCurrentFile ''
RS ← R.GetRecordSet ''
```

Starting with CAS 6, the "path" column value will "not" be blank if the object folder is Report and Programs. It will default to "\".
