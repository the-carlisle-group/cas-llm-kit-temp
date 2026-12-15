# GetWorkbookRanges
Gets list and details of all the Named Ranges in the file. Only named range objects will be returned.

Resulting RecordSet will have the following fields:

- NAME
- ADDRESS
- SHEET_NAME
- RANGE_NAME
- ROW_COUNT
- COLUMN_COUNT
- CELL_COUNT

Return an empty RecordSet object if no named ranges are defined.

### Syntax
`ExcelFile.GetWorkbookRanges emptyString`

### Arguments
emptyString

### Result
RecordSet

### Example

```
XL ← ExcelFile.New 'c:\temp\temp.xlsx'
RS ← XL.GetWorkbookRanges ''
```

CAS Report named ranges.

```
rs ← CasSession.GetCurrentFile ''
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report'
rep ← rs.RunCASReport item 'ExcelFile' 0
fr ← rep.GetWorkbookRanges ''
fr.Show ''
```
