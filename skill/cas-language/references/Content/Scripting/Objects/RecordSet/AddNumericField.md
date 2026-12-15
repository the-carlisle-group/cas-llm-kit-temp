# AddNumericField

Adds a new numeric field, or overwrites an existing numeric field, to a RecordSet

The AddNumericField method argument is followed by the field name and a number. The specified value is replicated across all rows in the RecordSet.

### Syntax
`RecordSet.AddNumericField fieldName value`

### Arguments
fieldName - CharString

>The name of the field to add or overwrite.

value - Numeric

>The numeric value to use for all rows.

### Result
N/A

### Example

```
R ← CasSession.GetCurrentFile ''
R.AddNumericField 'ORIGTERM' 360
```
