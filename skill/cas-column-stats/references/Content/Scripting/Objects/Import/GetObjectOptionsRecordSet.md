# GetObjectOptionsRecordSet
Return a RecordSet object with grid settings for option specified in the right argument. 

*Only compatible with Import (Classic) only.*
### Syntax
`Import.GetObjectOptionsRecordSet tabName`

### Arguments
tabName - CharString

> Options
> - Layout
> - Calculations
> - Mapping.

### Result
RecordSet

### Example

```
rs ← CasSession.GetCurrentFile ''
im ← rs.GetItem '\CAS Items\New Import'
import ← Import.New ''
import.ImportLayout ← im
ors ← import.GetObjectOptionsRecordSet 'Layout'
ors.Show ''
```
