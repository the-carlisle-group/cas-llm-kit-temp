# NotEqual
Checks if strings are not identical.

### Syntax
`CharString.NotEqual string`

### Arguments
string - CharString

### Result
Boolean

>Value|Description
>--|--
>0|False
>1|True

### Example

```
N ← CharString.New 'test'
M ← CharString.New 'other'
O ← N.NotEqual M
```
