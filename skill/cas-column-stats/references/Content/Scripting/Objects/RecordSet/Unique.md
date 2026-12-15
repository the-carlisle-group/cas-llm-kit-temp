# Unique
Return a unique set of records based on RecordSet.Key field values. First occurrence is used when duplicates are found.

### Syntax
`RecordSet.Unique emptyString`

### Arguments
emptyString

### Result
RecordSet

### Example

```
R←CasSession.GetCurrentFile ''
R.Key ← 'LOANID'
R2 ← R.Unique ''
```
