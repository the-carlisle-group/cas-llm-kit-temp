# Exists
Check if a Key exists in the HashMap.

### Syntax
`HashMap.Exists key`

### Argument
key - CharString

### Result
Boolean

### Example

```
KV ← HashMap.New ''
KV.Add 'First Name' (CharString.New 'John')
KV.Add 'Last Name' (CharString.New 'Smith')
KV.Add 'Age' (Numeric.New 21)
KV.Add 'Phone Numbers' (NumericList.New 5121234567 7179871234)
N ← CharString.New 'Age'
EX ← KV.Exists N
```
