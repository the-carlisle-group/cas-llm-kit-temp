# SetAsDate
Changes the type of a field from numeric to date. The field values must by numeric integers in the form YYYYMMDD. Method is useful with date calculations because the RecordSet.AddField method cannot distinguish between Numeric and Date results.

### Syntax
`RecordSet.SetAsDate fieldName`

### Arguments
fieldName - CharString

### Result 
N/A

### Example

```
R←CasSession.GetCurrentFile ''
R.AddField 'MTDATE' 'FPDATE mplus ORIGTERM'
R.SetAsDate 'MTDATE'
```
