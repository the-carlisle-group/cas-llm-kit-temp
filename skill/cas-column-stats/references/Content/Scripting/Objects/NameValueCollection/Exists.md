# Exists

Returns a Boolean object with the 1 if the name exists. Argument is a CharString.

### Example

```

ob ← NameValueCollection.New ''
ob.Add 'IC'(Boolean.New 1)
ob.Add 'ML'(Boolean.New 0)
ob.Add 'BL'(Boolean.New 0) 
ob.Add 'ASML'(Boolean.New 0)
i ← ob.Exists 'ML'
```
