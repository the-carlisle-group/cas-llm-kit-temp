# Execute
Import data from source.

Any argument other than a RecordSet will result in a new RecordSet

Execute with a RecordSet argument will replace any data in the passed RecordSet instance.

### Syntax
`Import.Execute input`

### Argument
emptyString | RecordSet

> emptyString - Return new RecordSet instance.
> 
> RecordSet   - Overwrite data in argument RecordSet instance.

### Result
RecordSet

### Example

```
FN ← CharString.New 'c:\temp\test.xlsx'
RS ← CasSession.GetCurrentFile ''
Item ← RS.GetItem '\Monthly Data\Scheduled Balances Import'
I ← Import.New ''
I.ImportLayout ← Item
I.FileName ← FN
RS ← I.Execute RS
```
