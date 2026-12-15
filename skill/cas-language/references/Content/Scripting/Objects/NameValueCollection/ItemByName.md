# ItemByName

Get an item value by name. <br />Method takes a CharString object argument.

### Example

```

ob ← NameValueCollection.New ''
ob.Add 'IC'(Boolean.New 1)
ob.Add 'ML'(Numeric.New 0)
ob.Add 'BL'(StringList.New 'one,two,three')
ob.Add 'ASML'(Boolean.New 0)
i ← ob.ItemByName 'BL'
i.Show ''
```
