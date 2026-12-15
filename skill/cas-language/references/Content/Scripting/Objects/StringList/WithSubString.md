# WithSubString
Return a list of items that contain specific text.

### Syntax
`StringList.WithSubString text`

### Argument
text - CharString

### Result
StringList

### Example

```
SubStr ← CharString.New 'ake'
S1 ← StringList.New 'Cake' 'Snack' 'Blake' 
S2 ← S1.WithSubString SubStr
```
