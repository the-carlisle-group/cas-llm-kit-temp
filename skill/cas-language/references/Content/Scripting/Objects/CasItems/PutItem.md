# PutItem
Put an item back and into the CasItems object.

Use CasItems.Replace to put items back into a CAS Session.

Use RecordSet.SetTemplate to put items into a RecordSet instance.

### Syntax
`CasItems.PutItem item path`

### Arguments
item

> Object resulting from CasItems.GetItem.

path - CharString

> Location and name of the new item. Folder must exist. 

### Example

```
R ← CasSession.GetCurrentFile ''
Items ← CasItems.New R
I ← Items.GetItem '\Import Layouts\Servicer Data'
path ← CharString.New 'My Reports\My Copy of Monthly Report'
Items.PutItem I path
```
