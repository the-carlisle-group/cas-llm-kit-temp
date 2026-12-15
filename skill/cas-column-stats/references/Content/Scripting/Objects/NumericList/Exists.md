# Exists
Check if a number exists in the list.

### Syntax
`NumericList.Exists num`

### Argument
num - Numeric

### Result
Boolean

### Example

```
nl ← NumericList.New 1 2 3 4 5 6
b ← nl.Exists 3
b.Show ''

b ← nl.Exists 99
b.Show ''
```
