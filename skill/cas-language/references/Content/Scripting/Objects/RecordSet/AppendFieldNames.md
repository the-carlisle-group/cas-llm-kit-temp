# AppendFieldNames

Rename field(s) by adding text to the beginning or end of each field name.

Method takes four arguments: FieldList (CharString), Value (CharString), Position (CharString) and IgnoreMissing (Boolean)

Blank FieldList will rename all fields in the RecordSet

### Example

```
rs.AppendFieldNames '' 'ORIG_' 'prefix' 1
rs.AppendFieldNames 'MTDATE,CURBAL' 'ORIG_' 'prefix' 1
rs.AppendFieldNames 'MTDATE,CURBAL' '_ORIG' 'suffix' 1
```
