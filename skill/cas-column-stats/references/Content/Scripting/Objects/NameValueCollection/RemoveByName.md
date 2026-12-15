# RemoveByName

Remove an item from the collection. Argument is a CharString<br /> object.

### Example

```

ob ← NameValueCollection.New ''
ob.Add 'IC'(Boolean.New 1)
ob.Add 'ML'(Boolean.New 0)
ob.Add 'BL'(Boolean.New 0) 
ob.Add 'ASML'(Boolean.New 0)
i ← ob.RemoveByName 'ML'
```
