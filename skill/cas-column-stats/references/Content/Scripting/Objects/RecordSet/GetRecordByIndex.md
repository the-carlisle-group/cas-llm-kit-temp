# GetRecordByIndex

The GetRecordByIndex method returns a Record object from a RecordSet , based on a numeric index value. The argument to this method is a number representing the index value of the record you want to return. (0 is the first record, 1 is the second record, ..etc). For example, RS is a RecordSet returning the 3rd record as a Record object R. This method can be used within a loop statement to individually loop through each record in a record set.

### Syntax
`RecordSet.GetRecordByIndex index`

### Arguments
index - Numeric

### Result
Record

### Example

```
R ← RS.GetRecordByIndex 2
NewRecordSet ← R.ToRecordSet ''
```
