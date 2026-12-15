# GetFieldDescriptions
Returns descriptions for all fields.

### Syntax
`RecordSet.GetFieldDescriptions emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
X ← CasSession.GetCurrentFile '' 
R ← X.GetFieldDesciptions ''
```
