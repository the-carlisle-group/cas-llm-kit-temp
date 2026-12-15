# Index
Return a 1 item Field object with the with the value at the specified index.

### Syntax
`Field.Index index`

### Argument
index - Numeric

### Result
Field

### Example

```
F ← RS.GetField 'SOMEFIELD'
N ← Numeric.New 4
F2 ← F.Index N
```
