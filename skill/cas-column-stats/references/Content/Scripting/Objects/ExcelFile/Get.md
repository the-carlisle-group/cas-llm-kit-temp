# Get
Retrieves cell values from an Excel spreadsheet.

The return type depends on the specified range:

- **Single cell** - Returns one of the following, depending on the cell's data type:
  - Numeric (for numbers)
  - CharString (for text)
  - DateStamp (for dates)

- **Multiple cells** - Returns a RecordSet object. The first row of the range is used as the Field names in the RecordSet, and subsequent rows contain the data. The [HeaderRow](../RecordSet/HeaderRow.md) property of the returned RecordSet is populated with a StringList containing the displayed text from the header row, exactly as shown in Excel.

**RecordSet field type determination:** When returning a RecordSet, field types are determined by examining the first cell of each column of data. The method first analyzes the Excel cell formatting:

- **Date format** - Column treated as Date. Invalid dates set to zero.
- **Text format** - Column treated as Text (includes special formats like Zip Code, Social Security Number, etc.)
- **Number or currency format** - Column treated as Numeric.

If the cell format is General or none of the above apply, the actual cell value is analyzed:

- **Null or text value** - Column treated as Text.
- **Numeric value** - Column treated as Numeric. Any text data in the column set to zero.
- **Date value** - Appears as 5-digit string or serial number.

**Note:** Named range lookups are controlled by the RangeScopeActiveSheet property. When set to 1 (default), named ranges are resolved on the active sheet. When set to 0, named ranges are resolved at workbook scope. See [RangeScopeActiveSheet](RangeScopeActiveSheet.md) for details.

**Alternative methods:** To extract a single row or column as a typed list (NumericList, StringList, or DateList) instead of a RecordSet, use [GetRowValues](GetRowValues.md) or [GetColumnValues](GetColumnValues.md). These methods are more efficient when working with one-dimensional data and provide direct access to list operations.

### Syntax
`ExcelFile.Get range`

### Arguments
range - CharString

Sample Values

>Description|Example
>--|--
>Used Range|''
>Range definition By Cells|A1:B5
>Named Range In Active Sheet|MYRANGE
>Named Range In Other Sheet|'Sheet 1'!MYRANGE

**Important:** Sheet-qualified syntax (e.g., `'SheetName'!...`) works only for **named ranges**, not for cell addresses. To access a cell range on a non-active sheet, use [SetActiveSheet](SetActiveSheet.md) first:

### Result
CharString, Numeric, DateStamp, or RecordSet

### Examples

**Extract entire active sheet as RecordSet**

The empty string returns all data from the active sheet's used range, with the first row as field names:

```
XL ← ExcelFile.Open 'c:\data\sales.xlsx'
RS ← XL.Get ''
```

**Extract single cell values**

Single cell references return typed scalar values (Numeric, CharString, or DateStamp):

```
XL ← ExcelFile.Open 'c:\data\report.xlsx'
Total ← XL.Get 'F10'        ⍝ Returns Numeric
Title ← XL.Get 'A1'         ⍝ Returns CharString
AsOf ← XL.Get 'B2'          ⍝ Returns DateStamp
```

**Extract cell range as RecordSet**

Multi-cell ranges return a RecordSet with first row as column names:

```
XL ← ExcelFile.Open 'c:\data\quarterly.xlsx'
Q1Data ← XL.Get 'B5:G12'
```

**Extract named range (active sheet scope)**

With the default RangeScopeActiveSheet setting of 1, named ranges are looked up on the active sheet:

```
XL ← ExcelFile.Open 'c:\data\workbook.xlsx'
XL.SetActiveSheet 'January'
JanData ← XL.Get 'SalesData'    ⍝ Gets "SalesData" range from January sheet

XL.SetActiveSheet 'February'
FebData ← XL.Get 'SalesData'    ⍝ Gets "SalesData" range from February sheet
```

**Extract named range with sheet qualification**

Use sheet-qualified syntax to get a range from a specific sheet:

```
XL ← ExcelFile.Open 'c:\data\workbook.xlsx'
Data ← XL.Get 'Sheet1!SalesData'
Summary ← XL.Get 'Summary!TotalRange'
```

**Extract named range (workbook scope)**

Set RangeScopeActiveSheet to 0 to use workbook scope for named range lookups:

```
XL ← ExcelFile.Open 'c:\data\workbook.xlsx'
XL.RangeScopeActiveSheet ← Boolean.New 0

⍝ Access workbook-scoped range
AnnualTotals ← XL.Get 'YearEndSummary'

⍝ Access sheet-scoped ranges by specifying the sheet
Q1 ← XL.Get 'Q1!QuarterData'
Q2 ← XL.Get 'Q2!QuarterData'
```

**Extract cell range from non-active sheet**

To access cell addresses on a specific sheet, use SetActiveSheet before calling Get:

```
XL ← ExcelFile.Open 'c:\data\workbook.xlsx'
XL.SetActiveSheet 'RASPIREPURCH'
Data ← XL.Get 'B13:K13'
```
