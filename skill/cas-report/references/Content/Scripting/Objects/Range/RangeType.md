# RangeType
Read-only property that specifies the range type; numeric or date range. This property is generated after running ApplyRange method.

*Note that the result of DataType is a literal and should be assigned to a CharString object.*

### Syntax
`Range.RangeType`

### Argument
N/A

### Result
Literal String

### Example

```
RT ← Rng.RangeType
CS ← CharString.New RT
```
