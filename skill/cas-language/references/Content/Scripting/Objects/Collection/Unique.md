# Unique
Returns a collection of unique items in the collection.

### Syntax
`Collection.Unique emptyString`

### Argument
emptyString

### Result
Collection

### Example

```
Item1 ← CharString.New 'one'
Item2 ← CharString.New 'two'
C ← Collection.New ''
C.Add Item1
C.Add Item2
C.Add Item1
C.Unique ''
```
