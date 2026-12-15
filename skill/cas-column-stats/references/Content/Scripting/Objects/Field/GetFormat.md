# GetFormat
Get field format string.

### Syntax
`Field.GetFormat emptyString`

### Argument
emptyString

### Result
CharString

### Example

```
F ← RS.GetField 'SOME_FIELD'
CS ← F.GetFormat ''
CS.Show ''
```
