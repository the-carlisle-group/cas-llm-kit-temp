# GetFileName
Returns file path set in the properties of ImportLayout.

### Syntax
`Import.GetFileName emptyString`

### Argument
emptyString

### Result
CharString

### Example

```
rs ← CasSession.GetCurrentFile ''
imp ← Import.New ''
imp.ImportLayout ← rs.GetItem '\Import Layouts\Test Import'
fn ← imp.GetFileName ''
fn.Show ''
```
