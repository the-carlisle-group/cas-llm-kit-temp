# Add
Add a new number to the end of the NumericList. Returns a Numeric object with the position (index) of the new item.

### Syntax
`NumericList.Add num`

### Argument
num - Numeric

### Result
Numeric

### Example

```
NL ← NumericList.New 1 2
NL.Add 3
P ← NL.Add 10
NL.Add 12
P.Show 'Position of 10'
```
