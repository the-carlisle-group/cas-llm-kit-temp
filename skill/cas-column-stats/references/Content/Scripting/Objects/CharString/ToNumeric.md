# ToNumeric
Convert a valid number to a Numeric object. Result value 0 for invalid conversions.

### Syntax
`CharString.ToNumeric emptyString`

### Arguments
emptyString

### Result
Numeric

### Example

```
CS ← CharString.New '123'
N ← CS.ToNumeric ''
```

### Example

```
CS ← CharString.New 'one'
N ← CS.ToNumeric ''
```
