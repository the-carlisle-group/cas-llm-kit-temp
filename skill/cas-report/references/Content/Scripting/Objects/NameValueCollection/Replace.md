# Replace

Replace an item in the collection by index. Method takes two right arguments. First is a Numeric with the key index. Second can be any object with the corresponding value.

### Example

```

ob ← NameValueCollection.New ''
ob.Add 'IC'(Boolean.New 1)
ob.Add 'ML'(Numeric.New 0)
ob.Add 'BL'(StringList.New 'one,two,three')
ob.Add 'ASML'(Boolean.New 0)
ob.Replace 2(StringList.New 'N/A')
```
