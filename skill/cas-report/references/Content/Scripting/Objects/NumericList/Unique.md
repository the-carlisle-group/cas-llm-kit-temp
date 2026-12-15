# Unique

Return a new NumericList with only unique values (duplicates removed).

### Syntax
`NumericList.Unique emptyString`

### Argument
emptyString

### Result
NumericList

### Example

```
nl ← NumericList.New 1 2 3 2 4 3 5 1
nl2 ← nl.Unique ''
nl2.Show ''
```
