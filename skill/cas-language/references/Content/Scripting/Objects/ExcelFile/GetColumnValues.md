# GetColumnValues

Extract values from a column range in an Excel spreadsheet and return them as a typed list object (NumericList, DateList, or StringList).

**Note:** Named range lookups are controlled by the RangeScopeActiveSheet property. When set to 1 (default), named ranges are resolved on the active sheet. When set to 0, named ranges are resolved at workbook scope. See [RangeScopeActiveSheet](RangeScopeActiveSheet.md) for details.

Invalid values convert according to CAS rules:
- Numeric: invalid values convert to 0
- Text: null/empty values convert to empty string ('')
- Date: invalid dates convert to 0

### Syntax
`ExcelFile.GetColumnValues range [expectedType]`

### Arguments
range - CharString

>CharString or text specifying the Excel range (e.g., "A1:A10")
>
>**Important:** Sheet-qualified syntax (e.g., `'SheetName'!A1:A10'`) is not supported for cell addresses. To access a range on a non-active sheet, use [SetActiveSheet](SetActiveSheet.md) first.

expectedType - CharString

>Optional. CharString or text specifying the data type: "Numeric", "Text", or "Date". If not provided, the type is automatically detected from the first cell in the range.

### Result
NumericList|StringList|DateList

### Examples

Extract a column of numbers from A3 to A7:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
NUMS ← XL.GetColumnValues 'A3:A7'
```

Extract a column using a CharString range:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
RANGE ← CharString.New 'B1:B20'
TEXT ← XL.GetColumnValues RANGE
```

Force text interpretation of numeric values:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
TEXT ← XL.GetColumnValues 'A1:A10' 'Text'
```

Extract dates with type override using CharString:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
RANGE ← CharString.New 'C1:C50'
DTYPE ← CharString.New 'Date'
DATES ← XL.GetColumnValues RANGE DTYPE
```
