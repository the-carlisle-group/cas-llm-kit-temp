# GetCalcTable
Retrieve a Calculation Table from the current RecordSet.

There is currently no procedure to put a Calculation Table back into a RecordSet.

### Syntax
`RecordSet.GetCalcTable tableName`

### Argument
tableName - CharString

### Result
RecordSet

>Field|Description
>--|--
>SELECTION|Selection statement
>CALCULATION|Result calculation statement

### Example

```
RS ← CasSession.GetCurrentFile ''
CR ← RS.GetCalcTable 'Test Calctable'
```
