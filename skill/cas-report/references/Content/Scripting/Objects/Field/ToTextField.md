# ToTextField
Convert a Numeric or Date field to Text.

Text fields will be returned unchanged as a new Field object.

Method uses the [makechar](https://v7x.carlislegroup.com/help/index.html#Content/UserFunctions/makechar) user function.

### Syntax
`Field.ToTextField format`

### Argument
format - CharString

### Result
Field

### Example

```
rt ← CasSession.GetCurrentFile '' 
fd ← rt.GetField 'CURBAL'
f ← fd.ToTextField 'CF16.2'
```
