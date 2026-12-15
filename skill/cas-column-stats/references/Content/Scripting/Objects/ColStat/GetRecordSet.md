# GetRecordSet
Returns a RecordSet object with the description, format, expression and sort values.

### Syntax
`ColStat.GetRecordSet emptyString`

### Arguments
emptyString

### Result
RecordSet

Field|Type|Description
--|--|--
DESCRIPTION|Text|Description value
FORMAT|Text|Format string
EXPRESSION|Text|Expression
SORT|Numeric|Sort order

### Example

```
CRS←CasSession.GetCurrentFile ''
Item←CRS.GetItem '\System Folders\Column Statistics\Sample'
CS←ColStat.New Item
RS←CS.GetRecordSet ''
RS.Show ''
```
