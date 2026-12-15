# Fields

The Fields property specifies the fields to be selected. It may be specified directly, or appended to via the AddFields method. If the Fields property is not specified, or is set to '', then all fields are assumed to be selected.

### Example

```
S ← Select.New ''
F ← CharString.New 'LOANID,RATE,CURBAL'
S.Fields ← F
```
