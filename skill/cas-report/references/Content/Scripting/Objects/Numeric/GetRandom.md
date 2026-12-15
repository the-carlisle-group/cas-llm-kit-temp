# GetRandom
Return a random number from 0 to the value of the current object. Current value must be 0 or a positive Integer. Random Float will be returned if the current value is zero.

### Syntax
`Numeric.GetRandom emptyString`

### Arguments
emptyString

### Result
Numeric

### Example

```
N ← Numeric.New 10
R ← N.GetRandom ''
R.Show ''
 
N ← Numeric.New 0
R ← N.GetRandom ''
R.Show ''
```
