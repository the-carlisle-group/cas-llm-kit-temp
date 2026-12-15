# GetValue
Get the value for a key in the HashMap. Returned value will be a reference to the original object.

### Syntax
`HashMap.GetValue key`

### Argument
key - CharString

### Result
Object

### Example

```
KV ← HashMap.New ''
KV.Add 'First Name' (CharString.New 'John')
KV.Add 'Last Name' (CharString.New 'Smith')
KV.Add 'Age' (Numeric.New 21)
KV.Add 'Phone Numbers' (NumericList.New 5121234567 7179871234)

VN ← CharString.New 'Age'
V ← KV.GetValue VN
V.Show ''
```
