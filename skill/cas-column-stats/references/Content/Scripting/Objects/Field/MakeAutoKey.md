# MakeAutoKey
Takes a Text Field and zero fill formats it according to the right argument.

The Field values will be right justified and blanks will be replaced with zeros.

### Syntax
`Field.MakeAutoKey width`

### Argument
width - Numeric

### Result
N/A

### Example

```
N ← Numeric.New 12
F ← RS.GetField 'SOMEFIELD'
F.MakeAutoKey N
```
