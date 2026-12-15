# GetItem
Returns an item from the selected RecordSet. It is often used to set the properties of an Import, Export and other CAS objects.

### Syntax
`RecordSet.GetItem path`

### Argument
path - CharString

> Full item path. I.e. \Import Layouts\Test Import

### Result
CAS Binary Object

### Example

```
rs ← CasSession.GetCurrentFile ''
imp ← Import.New ''
imp.ImportLayout ← rs.GetItem '\Import Layouts\Test Import'
fn ← imp.GetFileName ''
fn.Show ''
```
