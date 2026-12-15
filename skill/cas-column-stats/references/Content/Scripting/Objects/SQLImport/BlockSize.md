# BlockSize
Define how many records to process at one time. Default is 3000.

### Syntax
`SQLImport.BlockSize ← size`

### Argument
size - Numeric

### Example

```
SQL ← SQLImport.New ''
SQL.BlockSize ← Numeric.New 1000
```
