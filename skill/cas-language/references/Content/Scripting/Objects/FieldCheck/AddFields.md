# AddFields

The AddFields method adds a list of field names to the Fields property. The argument to this method must a simple string, CharString object or String object, whose value is field names separated by commas

### Example

```
F ← CharString.New 'LOANID,RATE,CURBAL'
Object.AddFields F
```
