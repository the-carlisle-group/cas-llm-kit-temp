# Desc
Desc specifies the description of the field.

*Note that the result of Desc is a literal and should be assigned to a CharString object.*

### Syntax
`Field.Desc`

### Argument
N/A

### Result
Literal String

### Example

```
F ← Loans.GetField 'BALANCE'
CS ← CharString.New F.Desc
```

```
F ← Loans.GetField 'BALANCE'
CS ← CharString.New 'New description.'
F.Desc ← CS.Value
```
