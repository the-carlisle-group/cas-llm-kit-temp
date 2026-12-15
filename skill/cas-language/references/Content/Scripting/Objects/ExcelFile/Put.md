# Put

The Put method places data into an Excel spreadsheet. The result is a CharString object with the actual range used for the data.

In its simplest form, it takes a RecordSet as its argument and places the data, with column titles, in the active sheet starting in cell "A1".

The Put method may also takes two arguments. In this case, the first argument is a single cell address in "A1" format or a named range that refers to a single cell. The second argument may be a RecordSet, Numeric, Boolean, DateStamp, CharString, or StringList, or NumericList, or Collection object or literal.

<b>If you use a "A1" range specification, the data will placed in the active sheet, which may or may not be the first sheet in the workbook. See the SetActiveSheet method.</b>

**Important:** Sheet-qualified syntax (e.g., `'SheetName'!A1`) works only for **named ranges**, not for cell addresses. To put data to a cell range on a non-active sheet, use [SetActiveSheet](SetActiveSheet.md) first.

For example, to put a text string into cell "A1":

### Example

```
X.Put 'A1' 'Hello'
```

To put a number object into the named range AGE:

### Example

```
X.Put 'AGE' 32
```

To put a date D into the cell "C3":

### Example

```
X.Put 'C3' D
```

NumericList object can be passed with a single cell range ("A1") in which the values will be place horizontally. If you pass in a range that is big enough to hold all the values, CAS will attempt to place the values within those cells.

### Example

```
D ← NumericList.New 1 2 3 4 5
X.Put 'C3:C7' D
```

For single strings, numbers, and dates no attempt is made to format the targeted Excel cell.

When putting single values to Excel, the range must specify a single cell.

To put the column titles of a RecordSet R starting at cell "A1":

### Example

```
X.Put 'A1' (R.GetFieldNames '')
```

To put the column data of a RecordSet R into the spreadsheet starting at the cell "A2":

### Example

```
X.Put 'A2' R
```

For RecordSets, the Put method formats the Excel columns appropriately.

When putting a RecordSet to Excel, the range must either refer to a single cell, or to a range large enough to accept the data. The range is first cleared, and then repopulated.

See also the InsertRecordSet method.
