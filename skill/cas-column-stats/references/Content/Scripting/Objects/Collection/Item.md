# Item
Returns object at specific index.

### Syntax
`Collection.Item index`

### Arguments
index - Numeric

### Result
object

### Example

```
Item1 ← CharString.New 'one'
Item2 ← CharString.New 'two'
C ← Collection.New ''
C.Add Item1
C.Add Item2
OB ← C.Item 1
```
