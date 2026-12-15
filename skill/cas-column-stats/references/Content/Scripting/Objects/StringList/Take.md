# Take
Get a list with the first # number of items.

### Syntax
`StringList.Take count`

### Arguments
count - Numeric

> Positive Integer takes from beginning.
>
> Negative Integer takes from the end.

### Result
StringList

### Example

```
SL ← StringList.New 'one,two,three,four,five'
SL ← SL.Take 2
```
