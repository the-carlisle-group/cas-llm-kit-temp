# Timeout
Set query timeout. Default is 30 seconds.

### Syntax
`SQLImport.Timeout ← seconds`

### Argument
seconds - Numeric

### Example

```
SQL ← SQLImport.New ''
SQL.Timeout ← Numeric.New 60
```
