# Clear
Clear out items in-place.

### Syntax
`Collection.Clear emptyString`

### Argument
emptyString

### Result
N/A

### Example

```
Item1 ← CharString.New 'one'
Item2 ← CharString.New 'two'
C ← Collection.New ''
C.Add Item1
C.Add Item2
C.Clear ''
```
