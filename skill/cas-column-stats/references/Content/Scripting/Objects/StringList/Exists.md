# Exists
Check if text exists in the list. Test is case-sensitive.

### Syntax
`StringList.Exists text`

### Arguments
text - CharString

### Result
Boolean

### Example

```
sl ← StringList.New 'one' 'two' 'three'
b ← sl.Exists CharString.New 'two'
b.Show ''

b ← sl.Exists 'four'
b.Show ''
```
