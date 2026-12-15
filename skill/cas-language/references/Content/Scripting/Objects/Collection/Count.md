# Count
Count number of objects in the collection.

### Syntax
`Collection.Count emptyString`

### Argument
emptyString

### Result
Numeric

### Example

```
X ← Collection.New ''
X.Add (CharString.New 'one')
X.Add (CharString.New 'two')
X.Add (CharString.New 'three')
Z ← X.Count ''
```
