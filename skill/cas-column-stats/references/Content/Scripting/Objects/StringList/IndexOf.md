# IndexOf
Returns the index of a item inside a StringList. If the item does not exist, the value equals the count of the StringList. The index starts at zero.

### Syntax
`StringList.IndexOf text`

### Argument
text - CharString

### Result
Numeric

### Example

```
SL ← StringList.New 'one,two,three,four'
N ← SL.IndexOf 'Three'
```
