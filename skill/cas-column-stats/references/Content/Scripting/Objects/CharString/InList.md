# InList
Returns true if this string is found in the supplied StringList.

### Syntax
`CharString.InList list`

### Argument
list - StringList

### Result
Boolean

### Example

```
CS ← CharString.New 'one'
SL ← StringList.New 'one' 'two' 'three'
B ← CS.InList SL
B.Show ''
```
