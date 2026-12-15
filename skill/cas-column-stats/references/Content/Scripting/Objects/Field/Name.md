# Name
Specifies the name of the field. 

*Note that the result of DataType is a literal and should be assigned to a CharString object.*

### Syntax
`Field.Name`

### Argument
N/A

### Result
Literal String

### Example

```
F ← Loans.GetField 'BALANCE'
F.Name ← 'OLD_BALANCE'
Loans.AddField F
```

```
CSName ← CharString.New 'OLD_BALANCE'
F ← Loans.GetField 'BALANCE'
F.Name ← CSName.Value
Loans.AddField F
```
