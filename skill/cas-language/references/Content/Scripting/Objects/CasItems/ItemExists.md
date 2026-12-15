# ItemExists
Method takes all items in the CasItems object, and copies them back into a file, a RecordSet, or the current CAS file.

### Syntax
`CasItems.ItemExists path`

### Arguments
path - CharString

### Result
Boolean

### Example

```
 CI ← CasItems.New ''
 B ← C1.ItemExists '\System Folders\Graphs\My Pie Chart'
```
