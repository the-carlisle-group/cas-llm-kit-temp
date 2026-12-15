# ImportLayout
Specify CAS Import Data or Import (Classic) item to be utilized as the import template.

### Syntax
`Import.ImportLayout ← itemObject`

### Arguments
itemObject 

> Object resulting from CasItems.GetItem.

### Example

```
RS ← CasSession.GetCurrentFile ''
Item ← RS.GetItem '\Monthly Data\Import'
I ← Import.New ''
I.ImportLayout ← Item
RS ←  I.Execute ''
```
