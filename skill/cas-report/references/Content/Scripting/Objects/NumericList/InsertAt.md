# InsertAt

Insert a number at a specific position (zero-based index) in the NumericList, returning a new NumericList.

### Syntax
`NumericList.InsertAt num index`

### Argument
num - Numeric

index - Numeric (integer, zero-based)

### Result
NumericList

### Example

```
nl ← NumericList.New 1 2 3 4 5
nl2 ← nl.InsertAt 99 2
nl2.Show ''
```
