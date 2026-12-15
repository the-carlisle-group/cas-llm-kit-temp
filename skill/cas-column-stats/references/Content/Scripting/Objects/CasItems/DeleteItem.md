# DeleteItem
Delete an item from a CasItems collection. 

### Syntax
`CasItems.DeleteItem itemPath`

### Argument
itemPath - CharString

> Full CAS object path.

### Example

```
R ← CasSession.GetCurrentFile ''
Items ← CasItems.New R
Items.DeleteItem '\CAS Items\Table Report\Main Sample'
```
