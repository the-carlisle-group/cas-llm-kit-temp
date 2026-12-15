# GetCommandText
Get Command Text set in the object properties.

*This method does not read the value of the SQLImport.CommandText property. Only the value set in the Import object properties.*

### Syntax
`SQLImport.GetCommandText ''`

### Argument
emptyString

### Result
CharString

### Example

```
rs ← CasSession.GetCurrentFile ''
imp ← SQLImport.New ''
imp.ImportLayout ← rs.GetItem '\SQL Layouts\Test Import'
fn ← imp.GetCommandText ''
fn.Show ''
```
