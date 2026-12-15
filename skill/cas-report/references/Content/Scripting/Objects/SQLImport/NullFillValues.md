# NullFillValues
Text value that replaces any null database values.

### Syntax
`SQLImport.NullFillValues ← value`

### Argument
value - CharString

### Example

```
SQL ← SQLImport.New ''
SQL.NullFillValues ← CharString.New 'N/A'
```
