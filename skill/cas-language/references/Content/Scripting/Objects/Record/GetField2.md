# GetField2

When applied to a Record object, the GetField2 method takes a CharString object containing the name of a field as its argument and returns a DateStamp, CharString or Numeric object depending on the field's data type.

### Syntax
`Record.GetField2 fieldName`

### Argument
fieldName - CharString

>The name of the field to retrieve.

### Result
CharString|Numeric|DateStamp

>Returns the appropriate object type based on the field's data type.

### Example

```
rec ← rs.GetRecordByIndex Numeric.New 0
curbalValue ← rec.GetField2 CharString.New 'CURBAL'
```
