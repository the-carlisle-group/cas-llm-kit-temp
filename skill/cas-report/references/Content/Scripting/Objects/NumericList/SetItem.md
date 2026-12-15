# SetItem

Replace a number at a specific position (zero-based index) in the NumericList.

### Syntax
`NumericList.SetItem index num`

### Argument
index - Numeric (integer, zero-based)

num - Numeric

### Result
Numeric

### Example

```
NL ← NumericList.New 1 2 3 4 5 6 7 8 9 10
NL.SetItem 5 10
NL.SetItem 6 (Numeric.New 25.8)
```
