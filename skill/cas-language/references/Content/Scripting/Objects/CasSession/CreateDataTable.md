
# CreateDataTable

Create a DataTable CAS item from a RecordSet with optional column and row labels.

### Syntax
`CasSession.CreateDataTable recordSet columnLabels rowLabels`

### Arguments
recordSet - RecordSet

>RecordSet containing the data

columnLabels - StringList

>StringList of column labels, or empty string to use RecordSet field names

rowLabels - StringList|Boolean

>Value|Description
>--|--
>StringList|Custom row labels (must match row count)
>0 or empty string|Default empty row labels
>1|Use first column of RecordSet as row labels (column will be removed from data)

### Result
DataTable

### Examples

**Create a DataTable using RecordSet field names and default row labels**

```
RS ← CasSession.GetCurrentFile ''
COLS ← CharString.New ''
ROWS ← Boolean.New 0
DT ← CasSession.CreateDataTable RS COLS ROWS
```

**Create a DataTable with custom column and row labels**

```
RS ← CasSession.GetCurrentFile ''
COLS ← StringList.New 'Column1' 'Column2' 'Column3'
ROWS ← StringList.New 'Row1' 'Row2' 'Row3'
DT ← CasSession.CreateDataTable RS COLS ROWS
```

**Use RecordSet field names with custom row labels**

```
RS ← CasSession.GetCurrentFile ''
COLS ← CharString.New ''
ROWS ← StringList.New 'Alpha' 'Beta' 'Gamma'
DT ← CasSession.CreateDataTable RS COLS ROWS
```

**Use the first data column as row labels**

```
⍝ Open Excel file and get data with product names in first column
XL ← ExcelFile.Open 'C:\Data\Sales.xlsx' '' 1 1
RS ← XL.Get 'ProductData'
XL.Close 0

⍝ Use first column as row labels (will be removed from data)
⍝ If first column is ProductName, Quantity, Price
⍝ Result: row labels = ProductName values, data columns = Quantity and Price
COLS ← CharString.New ''
UseFirstCol ← Boolean.New 1
DT ← CasSession.CreateDataTable RS COLS UseFirstCol
```

**Create DataTable items from Excel named range with custom labels and save to CAS file**

```
⍝ Get the current CAS file as a RecordSet
RS ← CasSession.GetCurrentFile ''

⍝ Open Excel file in read-only mode with new instance
XL ← ExcelFile.Open 'C:\Data\MyWorkbook.xlsx' '' 1 1

⍝ Define the range to extract from Excel
RNG ← CharString.New 'DATA_RANGE'
FirstRowRange ← XL.GetRowRangeByIndex RNG 0
FieldNames ← XL.GetRowValues FirstRowRange

⍝ Get the range data as a RecordSet
RSRange ← XL.Get RNG

⍝ Close the Excel file without saving
XL.Close 0

⍝ Generate numeric row labels (5, 6, 7...) for each row in the range
⍝ Using 5 as starting index for 1-based row numbering
RowNames ← (RSRange.RowCount '').GenerateIndices 5
RowNames ← RowNames.ToStringList ''

⍝ Create two DataTable items from the same RecordSet:
⍝ Item1: Uses custom column names from Excel header row, default row labels
EmptyRows ← CharString.New ''
Item1 ← CasSession.CreateDataTable RSRange FieldNames EmptyRows

⍝ Item2: Uses RecordSet field names for columns, custom numeric row labels
EmptyCols ← CharString.New ''
Item2 ← CasSession.CreateDataTable RSRange EmptyCols RowNames

⍝ Create a CasItems collection for managing items in the current file
CS ← CasItems.New RS

⍝ Save Item1 to existing path in the CAS file (custom column names, default row labels)
CS.PutItem Item1 '\System Folders\Data Tables\Table With Custom Columns'

⍝ Save Item2 to existing path in the CAS file (RecordSet field names, numeric row labels)
CS.PutItem Item2 '\System Folders\Data Tables\Table With Custom Rows'

⍝ Copy all items from the CasItems object back into the current CAS file
⍝ This commits/saves the two new DataTable items to the CAS file
CS.Replace 'CAS'
```
