# GenerateIndices

Generates a NumericList of N consecutive numbers for use in loops and iteration.

The start parameter controls whether indices are zero-based or one-based:

- **start = 0**: Generates N numbers from 0 to N-1 (zero-indexed: `0, 1, 2, ..., N-1`)
- **start = 1**: Generates N numbers from 1 to N (one-indexed: `1, 2, 3, ..., N`)

**Note:** Only 0 and 1 are valid start values. Arbitrary starting points are not supported.

The Numeric object value cannot be negative.

### Syntax
`Numeric.GenerateIndices start`

### Arguments
start - Boolean

>0 for zero-based indices, 1 for one-based indices.

### Result
NumericList

### Example

Generate numbers from 1 to 10 (one-indexed).

```
N ← Numeric.New 10
NL ← N.GenerateIndices 1
⍝ NL contains: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
```

### Example

Generate numbers from 0 to 9 (zero-indexed) for looping through records.

```
rs ← CasSession.GetCurrentFile''
rowCount ← rs.RowCount ''
indices ← rowCount.GenerateIndices 0
⍝ indices contains: 0, 1, 2, ..., rowCount-1

:For i :In indices.Value
    record ← rs.GetRecordByIndex i
    ⍝ Process record...
:EndFor

record.Show''
```
