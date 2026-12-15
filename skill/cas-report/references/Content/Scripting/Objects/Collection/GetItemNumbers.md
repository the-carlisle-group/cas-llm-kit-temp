# GetItemNumbers
Create a Collection of Numeric objects of (0,1, 2, ... n) for each Item in the Collection. Numbering starts with the index of 0.

### Syntax
`Collection.GetItemNumbers emptyString`

### Arguments
emptyString

### Result
NumericList

### Example

```
C ← Collection.New ''
C.Add CharString.New 'test'
C.Add CharString.New 'test'
C.Add CharString.New 'test'
NC ← C.GetItemNumbers ''
N2 ← NC.Item 2
```
