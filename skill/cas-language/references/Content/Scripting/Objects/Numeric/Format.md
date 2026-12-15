# Format
Return value as a string formatted according to argument.

*Result will contain no leading or trailing blanks.*

### Syntax
`Numeric.Format formatString`

### Arguments
formatString - Numeric

> CAS Format string

### Result
CharString

### Example

```
N ← Numeric.New 123.456
AV ← N.Format 'CF12.2'
```
