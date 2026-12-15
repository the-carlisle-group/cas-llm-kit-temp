# GetKeys
Get list of all Keys in the HashMap.

### Syntax
`HashMap.GetKeys emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
KV ← HashMap.New ''
KV.Add 'First Name' (CharString.New 'John')
KV.Add 'Last Name' (CharString.New 'Smith')
KV.Add 'Age' (Numeric.New 21)
KV.Add 'Phone Numbers' (NumericList.New 5121234567 7179871234)

LK ← KV.GetKeys ''
```
