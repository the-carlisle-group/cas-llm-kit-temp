# Count
Count number of items in the field.

### Syntax
`Field.Count emptyString`

### Argument
emptyString

### Result
Numeric

### Example

```
F ← Loans.GetField 'BALANCE'
Z ← F.Count ''
```
