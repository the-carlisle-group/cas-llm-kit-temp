# SetKey
Set Key property of the RecordSet. Method checks for valid field name syntax.

### Syntax
`RecordSet.SetKey key`

### Argument
key - CharString

### Result
N/A

### Example

```
key ← CharString.New key
r←RecordSet.New ''
r.SetKey key
k ← r.GetKey ''
k.Show ''
```
