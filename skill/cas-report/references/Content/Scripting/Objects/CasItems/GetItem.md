# GetItem
Return an item from the selected RecordSet. Often used to set the properties of an Import, Export and other objects.

*GetItem results cannot be used directly but in conjunction with the scripting objects that consume them.*

### Syntax
`CasItems.GetItem itemPath`

### Argument
itemPath - CharString

> Full CAS object path.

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
