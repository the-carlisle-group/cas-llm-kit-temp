# IndexOf
Return starting position of a substring. Starting position of search is required, default to 0 to start at the beginning.

Result is length of the CharString if value does not exist.

### Syntax
`CharString.IndexOf string start`

### Arguments
string - CharString
start - Numeric

### Result
Numeric

### Example

```
SP ← Numeric.New 0
CS1 ← CharString.New 'This is a CharString'
CS2 ← CharString.New 'is'
N ← CS1.IndexOf CS2 SP
```

### Example

```
SP ← Numeric.New 10
CS1 ← CharString.New 'A CharString is a CharString'
CS2 ← CharString.New 'CharString'
N ← CS1.IndexOf CS2 SP
```
