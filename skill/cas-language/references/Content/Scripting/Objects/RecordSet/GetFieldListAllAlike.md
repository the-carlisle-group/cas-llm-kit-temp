# GetFieldListAllAlike
Returns a list of fields where values are identical for the whole column.

### Syntax
`RecordSet.GetFieldListAllAlike emptyString`

### Argument
emptyString

### Result 
StringList

### Example

```
 crs←CasSession.GetCurrentFile '' 
 l←crs.GetFieldListAllAlike ''
```
