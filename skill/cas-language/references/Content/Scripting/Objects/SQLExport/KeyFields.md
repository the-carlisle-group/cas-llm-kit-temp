# KeyFields
Set key fields constructing a "where" clause when updating.

### Syntax
`SQLExport ← keys`

### Argument
keys - CharString

### Result 
N/A

### Example

```
SQL ← SQLExport.New ''
SQL.KeyFields ← CharString.New 'LOANID'
```
