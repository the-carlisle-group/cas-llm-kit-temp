# Add

Add an item to the collection. Method takes two right arguments. First is a CharString with the key name. Second can be any object that has the corresponding value.

### Example

```

ob ← NameValueCollection.New ''
ob.Add 'IC'(Boolean.New 1)
ob.Add 'ML'(Numeric.New 0)
ob.Add 'BL'(StringList.New 'one,two,three')
ob.Add 'ASML'(Boolean.New 0)
i ← ob.Count ''
```
