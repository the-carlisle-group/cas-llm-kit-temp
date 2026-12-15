
# HashMap
Generic collection of scripting Objects stored as Key-Value pairs. Key can be any valid character string. 

- Blanks in names are valid characters
- Values must be CAS objects
- Keys must be unique

Values are passed by *reference*. Modifying the object outside of the HashMap will change the value everywhere. Caution must be take when constructing Dictionaries from existing values.

### Example

```
KV ← HashMap.New ''
KV.Add 'First Name' (CharString.New 'John')
KV.Add 'Last Name' (CharString.New 'Smith')
KV.Add 'Age' (Numeric.New 21)
KV.Add 'Phone Numbers' (NumericList.New 5121234567 7179871234)

LK ← KV.GetKeys ''

KV.SetValue 'Age' (Numeric.New 25)
CT ← KV.Count ''

KV.Clear ''
CT ← KV.Count ''

N ← CharString.New 'Age'
EX ← KV.Exists N
```
