# Show

The Show method displays the report in the default viewer for the report type.

### Example

```
rs ← CasSession.GetCurrentFile ''
item ← rs.GetItem '\CAS Items\New Data List'
rep ← rs.RunReport item
rep.Show ''
```
