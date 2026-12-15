# AddTextField

Adds a new text field, or overwrites an existing text field, to a RecordSet

The AddTextField method argument is followed by the field name and a text string. The specified value is replicated across all rows in the RecordSet.

### Syntax
`RecordSet.AddTextField fieldName value`

### Arguments
fieldName - CharString

>The name of the field to add or overwrite.

value - CharString

>The text value to use for all rows.

### Result
N/A

### Example

```
R ← CasSession.GetCurrentFile ''
R.AddTextField 'DOCTYPE' 'Full'
```
