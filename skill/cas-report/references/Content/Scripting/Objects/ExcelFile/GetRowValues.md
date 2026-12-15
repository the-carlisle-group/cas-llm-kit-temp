# GetRowValues

Extract values from a row range in an Excel spreadsheet and return them as a typed list object (NumericList, DateList, or StringList). Cell values are converted to the target list type, and any values that cannot be converted are handled using CAS invalid-value rules.

**Note:** Named range lookups are controlled by the RangeScopeActiveSheet property. When set to 1 (default), named ranges are resolved on the active sheet. When set to 0, named ranges are resolved at workbook scope. See [RangeScopeActiveSheet](RangeScopeActiveSheet.md) for details.

Invalid or non-convertible values convert according to CAS rules:
- Numeric: invalid or non-numeric values convert to 0
- Text: null/empty values convert to empty string ('')
- Date: invalid or non-date values convert to 0

### Syntax
`ExcelFile.GetRowValues range [expectedType]`

### Arguments
range - CharString

>CharString or text specifying the Excel range (e.g., "A1:J1")
>
>**Important:** Sheet-qualified syntax (e.g., `'SheetName'!A1:J1`) is not supported for cell addresses. To access a range on a non-active sheet, use [SetActiveSheet](SetActiveSheet.md) first.

expectedType - CharString

>Optional. CharString or text specifying the data type: "Numeric", "Text", or "Date". If not provided, the type is automatically detected from the first cell in the range.

### Result
NumericList|StringList|DateList

### Examples

Extract a row of numbers from B11 to F11:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
NUMS ← XL.GetRowValues 'B11:F11'
```

Extract a row using a CharString range:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
RANGE ← CharString.New 'A5:J5'
TEXT ← XL.GetRowValues RANGE
```

Force numeric interpretation of text values:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
NUMS ← XL.GetRowValues 'C3:C10' 'Numeric'
```

Extract dates with type override using CharString for both arguments:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
RANGE ← CharString.New 'D2:J2'
DTYPE ← CharString.New 'Date'
DATES ← XL.GetRowValues RANGE DTYPE
```

Force text interpretation when extracting a row of numbers:

```
XL ← ExcelFile.New 'C:\Data\Report.xlsx'
CS_RANGE ← CharString.New 'A1:E1'
TEXT ← XL.GetRowValues CS_RANGE 'Text'
```
