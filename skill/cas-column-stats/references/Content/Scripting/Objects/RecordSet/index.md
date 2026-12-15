
# RecordSet

A RecordSet represents a full virtual CAS file in memory. When you load a CAS file, its main data table, items, layouts, and other stored objects are all part of the RecordSet.

You can load an existing file, work with selected records, or start a new RecordSet:

- `Loans ← CasSession.GetCurrentFile ''` reads the current file, ignoring the current selection.
- `Loans ← CasSession.GetCurrentSelection ''` reads the selected records.
- `Loans ← CasSession.GetFile 'c:\ports\casfile.cas'` reads a file from disk.
- `Details ← RecordSet.New ''` starts without rows or Fields.
- `Details ← RecordSet.New Loans` also starts without rows or Fields, but carries settings such as the Key from `Loans`. It does not copy the key Field or its values.

### Example

```
Loans ← CasSession.GetCurrentFile ''
Loans.Key ← 'LOANID'
Details ← RecordSet.New Loans
```
