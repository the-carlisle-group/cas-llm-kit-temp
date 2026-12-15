# SetItem
Replace an item within the Collection.

### Syntax
`Collection.Item index object`

### Arguments
index - Numeric
object - Instance of non-gui object.

### Result
N/A

### Example

```
Item1 ← CharString.New 'one'
Item2 ← CharString.New 'two'
Item3 ← CharString.New 'three'
C ← Collection.New ''
C.Add Item1
C.Add Item2
C.SetItem 0 Item3
```
