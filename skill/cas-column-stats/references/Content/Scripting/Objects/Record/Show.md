# Show

The Show method display details and data for the record. It uses a RecordSet.Show method for displaying the result.

### Example

```
rs ← CasSession.GetCurrentFile ''
rec ← rs.GetRecordByIndex 0
rec.Show ''
```
