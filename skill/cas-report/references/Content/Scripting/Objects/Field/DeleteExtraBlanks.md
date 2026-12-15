# DeleteExtraBlanks
Squeeze out blank rows from a field.

### Syntax
`Field.DeleteExtraBlanks emptyString`

### Argument
emptyString

### Result
Field

### Example

```
F ← RS.GetField 'ADDRESS'
F.DeleteExtraBlanks ''
```
