# Password
Database password.

*Caution should be taken storing credentials in scripts.*

### Syntax
`SQLImport.Password ← pw`
### Argument
pw - CharString

### Example

```
SQL ← SQLImport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
```
