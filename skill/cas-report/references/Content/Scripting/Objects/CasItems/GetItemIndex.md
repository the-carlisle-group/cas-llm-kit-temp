# GetItemIndex
Return the internal index of a CAS object.

### Syntax
`CasItems.GetItemIndex itemPath`

### Argument
itemPath - CharString

> Full CAS object path.

### Result
Numeric

### Example

```
ci ← CasItems.New ''
n ← ci.GetItemIndex '\System Folders\Partitions\RateType'
n.Show ''
```
