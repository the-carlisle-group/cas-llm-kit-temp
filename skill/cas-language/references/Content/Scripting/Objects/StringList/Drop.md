# Drop
Drop item from the list. 

### Syntax
`StringList.Drop count`

### Argument
count - Numeric

> Positive Integer drops from beginning.
>
> Negative Integer drops from the end.

### Result
StringList

### Example

```
SL ← StringList.New 'one,two,three,four,five'
SL ← SL.Drop 3
```
