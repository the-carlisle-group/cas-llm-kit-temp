# SetFileName
Set the FileName property.

### Syntax
`Import.SetFileName fileName`

### Argument
fileName - CharString

### Example

```
rs ← CasSession.GetCurrentFile ''
imp ← Import.New ''
imp.ImportLayout ← rs.GetItem '\Import Layouts\Test Import'
imp.SetFileName 'c:\temp\myfile.csv'
rsTMP ← imp.Execute ''
```
