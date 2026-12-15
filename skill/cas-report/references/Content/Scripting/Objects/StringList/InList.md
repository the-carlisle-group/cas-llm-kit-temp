# InList
True if a string exists as an item in the list.

### Syntax
`StringList.InList text`

### Argument
text - CharString

### Result
Boolean

### Example

```
L ← StringList.New 'One' 'Two' 'Three'
S ← CharString.New 'Two'
B ← L.InList S

B ← L.InList 'Five'
```
