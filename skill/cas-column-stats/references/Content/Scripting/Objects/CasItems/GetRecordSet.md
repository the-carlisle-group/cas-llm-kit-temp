# GetRecordSet
Returns a RecordSet object with the name, type, path, fully qualified name and the object index of each item.

The result includes deleted items. Use the [RemoveDeletedItems](RemoveDeletedItems.md) method to exclude deleted items from the results.

Folder "Report and Programs" is represented by "\\".

### Syntax
`CasItems.GetRecordSet emptyString`

### Arguments
emptyString

### Result
RecordSet

Field|Description
--|--
NAME|Item name
TYPE|Item type
FOLDER|File parent folder
FULLNAME|Item path
ITEMFILEINDEX|N/A
CREATEDBY|
CREATEDDATE|
MODIFIEDBY|
MODIFIEDDATE|
ITEMTREEINDEX|N/A

### Example

**Get all items including deleted items**

```
R ← CasSession.GetCurrentFile ''
Items ← CasItems.New R
RS ← Items.GetRecordSet ''
```

**Get items excluding deleted items**

```
R ← CasSession.GetCurrentFile ''
Items ← CasItems.New R
Items.RemoveDeletedItems ''
RS ← Items.GetRecordSet ''
```
