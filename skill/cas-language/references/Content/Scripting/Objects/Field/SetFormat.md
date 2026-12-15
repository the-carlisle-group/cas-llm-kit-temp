# SetFormat
Set field format string.

### Syntax
`Field.SetFormat format`

### Argument
format - CharString

### Result
N/A

### Example

```
CS ← CharString.New 'CF14.3'
F ← RS.GetField 'SOME_FIELD'
F.SetFormat CS
```
