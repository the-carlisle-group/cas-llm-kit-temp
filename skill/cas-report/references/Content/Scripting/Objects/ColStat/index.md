
# ColStat
Create column statistics object.

`ColStat.New Path|Object|RecordSet`

### Arguments
Type|Description
--|--
Path|Full path to an object in the current CAS file.
Object|Column Statistic object result of RecordSet.GetItem.
RecordSet|RecordSet representing a Column Statistic grid. See CasItems.GetRecordSet.

### Example

```
CRS←CasSession.GetCurrentFile ''
Item←CRS.GetItem '\System Folders\Column Statistics\Sample'
CS←ColStat.New Item
RS←CS.GetRecordSet ''
RS.Show ''
```
