# FixFieldNames
Remove field name trailing blank characters introduced through operations on the current RecordSet. Method modifies RecordSet instance in-place.

### Syntax
`RecordSet.FixFieldNames emptyString`

### Argument
emptyString

### Result
N/A

### Example

```
RS ← CasSession.GetCurrentFile ''
RS.FixFieldNames ''
```
