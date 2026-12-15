# Take
Create a substring with the first # number of characters.

### Syntax
`CharString.Take count`

### Arguments
count - Numeric

> Positive Integer take from beginning.
> 
> Negative Integer take from end.

### Example

```
CS ← CharString.New 'abcdefg'
CS ← CS.Take 3
```

### Example

```
CS ← CharString.New 'abcdefg'
CS ← CS.Take (-3)
```
