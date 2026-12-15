# RemoveDeletedItems
Removes objects from the Deleted Items folder.

### Syntax
`CasItems.RemoveDeletedItems emptyString`

### Argument
emptyString

### Example
```
R ← CasSession.GetCurrentFile ''
Items ← CasItems.New R
Items.RemoveDeletedItems ''
RS ← Items.GetRecordSet ''
RS.Show ''
```
