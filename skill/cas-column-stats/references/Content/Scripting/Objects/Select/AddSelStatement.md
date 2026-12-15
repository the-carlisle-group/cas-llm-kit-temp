# AddSelStatement

The AddSelStatement method may take a literal string or a Field object as its argument.

### Example

```
S ← Select.New ''
CS ← CharString.New 'RATE gt 4.23'
S.AddSelStatement CS.Value
```

Or

### Example

```
S ← Select.New ''
S.AddSelStatement 'RATE gt 4.23'
S.AddSelStatement 'CURBAL gt 100000'
```
