# GetField

When applied to a RecordSet object, the GetField method takes the name of a field as its argument and returns a Field object.

### Syntax
`RecordSet.GetField name`

### Argument
name - ChartString

### Result
Field

### Example

```
F ← RS.GetField 'CURBAL'
```
