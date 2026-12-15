# ToRecordSet

Returns a one row RecordSet object from a Record object.

Where R is a Record object and RS is the new

You can pass a RecordSet as the right argument starting with CAS 6.0.402. Reusing a RecordSet will improve peromance in a looping script.RecordSet object

### Example

```
RS ← R.ToRecordSet ''
```

### Example

```
RS ← CasSession.GetCurrentFile ''
TempRS ← RecordSet.New ''
IsDone ← Boolean.New 0
:While IsDone
 R ← RS.GetRecordByIndex 4
 TempRS ← R.ToRecordSet TempRS
 IsDone ← Boolean.New 1
:EndWhile
```
