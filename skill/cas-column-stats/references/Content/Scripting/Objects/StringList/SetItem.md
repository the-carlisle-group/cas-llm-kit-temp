# SetItem

Replace an item within the StringList collection.

### Syntax
`StringList.SetItem index text`

### Arguments
index - Numeric

> The index of the item to replace.

text - CharString

> The new text that replaces the existing item.

### Result
N/A

### Example

```
SL ← StringList.New 'one,two,three,four'
CS ← CharString.New 'New Value'
SL.SetItem 2 CS
```
