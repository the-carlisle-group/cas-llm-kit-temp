# LastIndexOf
Return last starting position of a substring. 

Result is length of the CharString if value does not exist.

### Syntax
`CharString.LastIndexOf string`

### Arguments
string - CharString

### Result
Numeric

### Example

```
CS1 ← CharString.New 'This is a CharString'
CS2 ← CharString.New 'is'
N ← CS1.LastIndexOf CS2
N.Show ''
```
