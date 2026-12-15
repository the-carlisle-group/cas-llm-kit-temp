# Count
Returns the number of items in the CasItems object, including deleted items.

Use the [RemoveDeletedItems](RemoveDeletedItems.md) method first to exclude deleted items from the count.

### Syntax
`CasItems.Count emptyString`

### Argument
emptyString

### Result
Numeric

### Examples

**Get the total count of items including deleted items**

```
RS ← CasSession.GetCurrentFile ''
Items ← CasItems.New RS
N ← Items.Count ''
N.Show ''
```

**Count items excluding deleted items**

```
RS ← CasSession.GetCurrentFile ''
Items ← CasItems.New RS
Items.RemoveDeletedItems ''
N ← Items.Count ''
N.Show ''
```
