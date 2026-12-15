# PutWorkbookRange

The PutWorkbookRange method places data into an Excel spreadsheet. It works identical to the Put method unless a second argument is specified. The defined range is set within the workbook and not on the ActiveSheet.

In its simplest form, it takes a RecordSet as its argument and places the data, with column titles, in the active sheet starting in cell 'A1'.

The PutWorkbookRange method takes two arguments. The first argument is a single cell address in 'A1' format or a named range that refers to a single cell. The second argument may be a RecordSet, Numeric, DateStamp, CharString, or StringList object or literal.

For example, to put a text string into cell B2 on the sheet "Page 6":

### Example

```
R ← CharString.New '=''Page 6''!$B$2'
X.PutWorkbookRange 'A1' 'Hello'
```

To put a number object into the named range AGE:

### Example

```
X.PutWorkbookRange 'AGE' 32
```

To put a date D into the cell 'C3':

### Example

```
X.PutWorkbookRange 'C3' D
```

For single strings, numbers, and dates, no attempt is made to format the targeted Excel cell.

When putting single values to Excel, the range must specify a single cell.

To put the column titles of a RecordSet R starting at cell 'A1':

### Example

```
X.PutWorkbookRange 'A1' (R.GetFieldNames '')
```

To put the column data of a RecordSet R into the spreadsheet starting at the cell 'A2':

### Example

```
X.PutWorkbookRange 'A2' R
```

For RecordSets, the Put method formats the Excel columns appropriately.

When putting a RecordSet to Excel, the range must either refer to a single cell, or to a range large enough to accept the data. The range is first cleared, and then repopulated.

See also the InsertRecordSet method.
