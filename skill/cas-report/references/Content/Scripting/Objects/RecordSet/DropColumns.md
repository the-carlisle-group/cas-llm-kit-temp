# DropColumns
Drop fields from a RecordSet.

### Syntax
`RecordSet.DropColumns count`

### Argument 
count - Numeric
  > Positive Integer drops from the beginning.
  > Negative Integer drops from the end.

### Result
RecordSet

### Example

```
 rs←CasSession.GetCurrentFile ''
 rs2←rs.DropColumns 3
 rs2←rs.DropColumns (-1)
 rs2.Show ''
 ```
