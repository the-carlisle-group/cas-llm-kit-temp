# Catenate
Use `Catenate` to append the records from one RecordSet after those in another. It returns a new RecordSet and leaves both originals unchanged. Records are not matched by Key: if both files contain the same key value, both records are kept.

The first RecordSet determines which Fields appear in the result. If it has no Fields, the result takes its Fields and records from the second RecordSet. Otherwise, Fields must match by name and type. For appended records, a missing or mismatched Field gets a blank for Text or zero for Numeric and Date. Fields found only in the second RecordSet are left out.

### Syntax
`RecordSet.Catenate rs`

### Argument
rs - RecordSet

### Result
RecordSet

### Example

```
loans ← CasSession.GetCurrentFile ''
additionalLoans ← CasSession.GetFile 'c:\temp\import.cas'
allLoans ← loans.Catenate additionalLoans
```
