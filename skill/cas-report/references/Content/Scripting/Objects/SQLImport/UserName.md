# UserName
Database username.

*Caution should be taken storing credentials in scripts.*

### Syntax
`SQLImport.UserName ← user`
### Argument
user - CharString

### Example

```
SQL ← SQLImport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
```
