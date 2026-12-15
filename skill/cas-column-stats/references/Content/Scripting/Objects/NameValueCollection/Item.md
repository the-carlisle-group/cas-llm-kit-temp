# Item

Get an item value by index location. <br />Method takes a Numeric object argument.

### Example

```

ob ← NameValueCollection.New ''
ob.Add 'IC'(Boolean.New 1)
ob.Add 'ML'(Numeric.New 0)
ob.Add 'BL'(StringList.New 'one,two,three')
ob.Add 'ASML'(Boolean.New 0)
i ← ob.Item 2
i.Show ''
```
