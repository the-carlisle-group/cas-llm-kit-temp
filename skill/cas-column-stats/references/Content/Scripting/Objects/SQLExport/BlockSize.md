# BlockSize
Define how many records to process at one one. The default is 3000.

### Syntax
`SQLExport.BlockSize ← size`

### Argument
size - Numeric

### Result
N/A

### Example

```
SQL ← SQLExport.New ''
SQL.BlockSize ← Numeric.New 1000
```
