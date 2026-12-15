# GetMatchDetails
Returns a RecordSet with the matching record details from the comparison.

### Syntax
`FieldCompare.GetMatchDetails ''`

### Argument
N/A

### Result
RecordSet

### Example

```
rs1 ← CasSession.GetCurrentFile ''
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 7.0 Samples and Exercises\Samples\sample2.cas'
fc ← FieldCompare.New ''
fc.RecordSet1 ← rs1
fc.RecordSet2 ← rs2
fc.Key1 ← 'LOANID'
fc.Key2 ← 'LOANID'
fc.Compare ''
md ← fc.GetMatchDetails ''
md.Show ''
```
