# Execute
Run *row-returning* commands that import data.

*For non row-returning commands, the Execute method executes the command and returns an empty RecordSet, which may be ignored.*

### Syntax
`SQLImport.Execute ''`

### Argument
emptyString

### Result
RecordSet

### Example

```
T ← RecordSet.New ''
T.Open 'C:\Ports\Script Testing\SQL Import.cas'
SQL ← SQLImport.New ''
SQL.ImportLayout ← T.GetItem '\Imports\Test Access File'
L ← SQL.Execute ''
```
