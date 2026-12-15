# AddSurrogateID

This method adds a numeric field to the RecordSet containing the row number for each row, starting at 0. It can be used to uniquely identify each row.

### Example

```
RS ← CasSession.GetCurrentFile ''
RS.AddSurrogateID 'TEMP_ID'
```
