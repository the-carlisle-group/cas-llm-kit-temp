# Resize
Resizes the string length. Characters will be dropped from the rear if length is shorter than the original string and blanks padded if longer.

### Syntax
`CharString.Resize length`

### Arguments
length - Numeric

> New CharString length

### Result
CharString

### Example

```
CS ← CharString.New 'Hello'
CS.Resize 2
```
