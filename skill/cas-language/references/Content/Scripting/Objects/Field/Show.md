
# Show
Display object in a modal form.

### Syntax
`Field.Show emptyString`

### Arguments
emptyString 

### Result
N/A

### Example

```
 rs ← CasSession.GetCurrentFile ''
 field ← rs.GetField 'STATE'
 field ← field.Unique ''
 field.Show ''
```
