# FrequencyCount
Get frequency of each unique value.

### Syntax
`Field.FrequencyCount emptyString`

### Argument
emptyString

### Result
RecordSet

Name|Description
--|--
FIELD_NAME|Original field name.
FIELD_NAME_COUNT|Original field name with COUNT suffix

### Example

```
F ← RS.GetField 'LOANPURP'
RS ← F.FrequencyCount ''
```
