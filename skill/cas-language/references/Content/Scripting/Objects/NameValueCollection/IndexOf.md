# IndexOf

Returns a Numeric object with the index of an item name by name. Argument is a CharString. Index starts at zero.

### Example

```

ob ← NameValueCollection.New ''
ob.Add 'IC'(Boolean.New 1)
ob.Add 'ML'(Boolean.New 0)
ob.Add 'BL'(Boolean.New 0) 
ob.Add 'ASML'(Boolean.New 0)
i ← ob.IndexOf 'ML'
```
