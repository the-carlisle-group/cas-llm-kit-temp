# SetValue
Overwrite the value of an existing Key-Value pair to a HashMap.

### Syntax
`HashMap.SetValue key value`

### Arguments
key - CharString

Value - Object

### Result
N/A

### Example

```
KV ← HashMap.New ''
KV.Add 'First Name' (CharString.New 'John')
KV.Add 'Last Name' (CharString.New 'Smith')
KV.Add 'Age' (Numeric.New 21)
KV.Add 'Phone Numbers' (NumericList.New 5121234567 7179871234)
KV.SetValue 'First Name' (CharString.New 'John J')
```
