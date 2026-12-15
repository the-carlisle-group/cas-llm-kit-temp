# Replicate

Return a new NumericList with the argument value replicated by the sum of values in the current NumericList.

**Note:** Large integers in the NumericList can sum to very large values, creating a very large replicated result which may cause memory or performance issues.

### Syntax
`NumericList.Replicate num`

### Argument
num - Numeric

### Result
NumericList

> **Note:** Large integers in the NumericList can produce very large results. The returned list will have a length equal to the sum of all values in the NumericList. For example, a NumericList containing `1000 2000 3000` would replicate the argument 6,000 times, creating a list with 6,000 elements.

### Example

```
NL ← NumericList.New 1 2 3
NL2 ← NL.Replicate 7
```
