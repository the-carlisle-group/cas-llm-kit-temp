# AndExecute

The AndExecute method takes a RecordSet as its argument, and returns a RecordSet with the specified records and fields as its result. If the SelStatements property contains more than one statement, they are "and-ed" together.

### Example

```
RS ← CasSession.GetCurrentFile ''
S ← Select.New ''
S.AddSelStatement 'RATE gt 4.23'
S.AddSelStatement 'CURBAL gt 100000'
RS_New ← S.AndExecute RS
```
