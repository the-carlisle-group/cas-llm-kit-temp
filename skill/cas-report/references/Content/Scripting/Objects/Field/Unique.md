# Unique
Get unique values of the field.

### Syntax
`Field.Unique emptyString`

### Argument
emptyString

### Result
Field

### Example

```
 rs ← CasSession.GetCurrentFile ''
 field ← rs.GetField 'STATE'
 field ← field.Unique ''
 field.Show ''
 ```
