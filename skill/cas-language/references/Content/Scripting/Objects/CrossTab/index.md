
# CrossTab
Create a cross tabulation table on the unique items of two fields. Similar to pivot table.

### Example

```
CS←CasSession.GetCurrentFile ''

CT←CrossTab.New ''
CT.RecordSet ← CS
CT.RowField←'STATE'
CT.ColField←'PROPTYPE'
CT.KeepZeroRows←1
CT.KeepZeroColumns←1
CT.NullDisplayValue←'N/A'

CT.SetExpression CS.GetItem '\System Folders\Column Statistics\Sample #2'

RS←CT.Execute ''
```
