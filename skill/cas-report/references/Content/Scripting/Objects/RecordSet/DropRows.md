# DropRows
Drop records from a Recordset

### Syntax
`RecordSet.DropRows count`

### Argument
count - Numeric 

>Positive Integer drops from the beginning.

>Negative Integer drops from the end.

### Result
RecordSet 

### Example

```
rs←CasSession.GetCurrentFile ''
rs2←rs.DropRows  3
rs2←rs.DropRows (-1)
rs2.Show ''
```
