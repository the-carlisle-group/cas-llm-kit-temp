# SelStatements

The SelStatements property specifies one or more selection statements. It may be specified directly or appended to via the AddSelStatement method. Takes a literal string or a Field object as its argument.

### Example

```
S ← Select.New ''
CS ← CharString.New 'RATE gt 4.23'
S.SelStatements ← CS.Value
```

Or

### Example

```
S ← Select.New ''
S.SelStatements ← 'RATE gt 4.23'
```
