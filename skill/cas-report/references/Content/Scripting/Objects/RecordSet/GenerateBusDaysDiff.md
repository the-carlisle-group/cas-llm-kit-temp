# GenerateBusDaysDiff
Generates an Excel workbook showing the business day differences between two date fields.

### Syntax
`RecordSet.GenerateBusDaysDiff StartDate EndDate Calendar`

### Arguments
StartDate - CharString

> Start date field name.

EndDate - CharString

> End date field name.

Calendar - CharString

> Calendar type. Bond or Federal

### Result
ExcelFile

### Example

```
rs ← CasSession.GetCurrentFile ''
xl ← rs.GenerateBusDaysDiff 'START_DATE' 'END_DATE' 'Bond'
xl.Show ''
```
