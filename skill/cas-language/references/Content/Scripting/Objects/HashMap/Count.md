# Count
Count the number of items in the HashMap.

### Syntax
`HashMap.Count emptyString`

### Argument
emptyString

### Result
Numeric

### Example

```
KV ← HashMap.New ''
KV.Add 'First Name' (CharString.New 'John')
KV.Add 'Last Name' (CharString.New 'Smith')
CT ← KV.Count ''
KV.Clear ''
CT ← KV.Count ''
```
