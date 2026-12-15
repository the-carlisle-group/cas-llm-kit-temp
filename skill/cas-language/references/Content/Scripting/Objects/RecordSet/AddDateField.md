# AddDateField

Adds a new date field, or overwrites an existing date field, to a RecordSet

The AddDateField method argument is followed by the field name and a date. The specified value is replicated across all rows in the RecordSet.

### Syntax
`RecordSet.AddDateField fieldName value`

### Arguments
fieldName - CharString

>The name of the field to add or overwrite.

value - DateStamp|Numeric

>The date value (YYYYMMDD format) to use for all rows.

### Result
N/A

### Example

```
R ← CasSession.GetCurrentFile ''
R.AddDateField 'TAPEDATE' 20050601
```
