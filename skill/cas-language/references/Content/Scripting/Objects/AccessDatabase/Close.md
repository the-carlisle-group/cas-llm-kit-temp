
# Close
Close existing Access database.

### Syntax
`AccessDatabase.Close emptyString`

### Arguments
emptyString

### Example

```
AX ← AccessDatabase.New ''
AX.Create 'C:\temp\myfile.accdb'
AX.Close ''
```
