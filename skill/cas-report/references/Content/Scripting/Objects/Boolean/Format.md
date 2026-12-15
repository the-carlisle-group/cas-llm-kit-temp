# Format
Return formatted text according to the argument.

### Syntax
`Boolean.Format formatType`

### Argument
formatType - Numeric

>Value|Result
>--|--
>1|True or False
>2|Yes or No

### Result
CharString

### Example

```
b ← Boolean.New 1
cs ← b.Format 1
cs ← b.Format 2
cs.Show ''
```
