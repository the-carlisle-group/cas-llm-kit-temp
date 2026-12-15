# ToNumericField
Convert a Text or Date field to Numeric.

Numeric fields will be returned unchanged as a new Field object.

Invalid numbers default to zero.

Method uses the [makenum](https://v7x.carlislegroup.com/help/index.html#Content/UserFunctions/makenum) user function.

### Syntax
`Field.ToNumericField emptyString`

### Argument
emptyString

### Result
Field

### Example

```
rt ← CasSession.GetCurrentFile '' 
fd ← rt.GetField 'UNITS'
f ← fd.ToNumericField ''
```
