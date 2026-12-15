# ToString
Returns list items as a comma-separated string.

### Syntax
`StringList.ToString sep`

### Argument
sep - CharString

Single character separator. Empty String '' defaults to comma. 

### Result
CharString

### Example

```
L ← StringList.New ''
L.Add 'one'
L.Add 'two'
L.Add 'three'
S ← L.ToString ','
```
