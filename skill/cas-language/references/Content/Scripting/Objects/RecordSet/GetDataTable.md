# GetDataTable
Retrieve a Data Table from the current RecordSet. The result will be a three item Collection object. 

*There is currently no procedure to put a Data Table back into a RecordSet.*

### Syntax
`RecordSet.GetDataTable tableName`

### Argument
tableName - CharString

### Result
Collection

> The first item is a StringList object containing the original Data Table column captions. 
> 
> The second item is a StringList object containing the row titles. 
> 
> The third and last item is a RecordSet object with the table data.

### Example

```
RS ← CasSession.GetCurrentFile ''
CL ← RS.GetDataTable 'Test Calctable'
COLS ← CL.Item 0
ROWS ← CL.Item 1
RSD ← CL.Item 2
RSD.Show ''
```
