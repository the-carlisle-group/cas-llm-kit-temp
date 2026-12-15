# GetKey
Get Key property of the RecordSet.

### Syntax
`RecordSet.GetKey emptyString`

### Argument
emptyString

### Result
CharString

### Example

```
key ← CharString.New key
r←RecordSet.New ''
r.SetKey key
k ← r.GetKey ''
k.Show ''
```

```
r←RecordSet.New ''
r.Key ← 'LOANID'
k ← r.GetKey ''
k.Show ''
```
