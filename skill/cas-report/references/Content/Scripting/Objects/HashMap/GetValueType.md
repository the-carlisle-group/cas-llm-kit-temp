# GetValueType
Get Value object type.

### Syntax
`HashMap.GetValueType key`

### Argument
key - CharString

### Result
CharString

### Example

```
KV ← HashMap.New ''
KV.Add 'First Name' (CharString.New 'John')
KV.Add 'Last Name' (CharString.New 'Smith')
KV.Add 'Age' (Numeric.New 21)
KV.Add 'Phone Numbers' (NumericList.New 5121234567 7179871234)
(KV.GetValueType 'Phone Numbers').Show ''
```
