# RangeScopeActiveSheet

A Boolean property that determines the scope for named range lookups when retrieving data by range address or name.

Default value is 1 (true).

When set to 1 (default), the Get, GetRowValues, and GetColumnValues methods use the active sheet scope when looking up named ranges. This means ranges are resolved using the worksheet scope of the currently active sheet.

When set to 0 (false), these methods use workbook scope instead. This means ranges are resolved at the workbook level using the Application scope. If the ExcelFile object is connected to an Excel instance with multiple workbooks open, the currently active workbook in that instance will be used for range lookups.

**Important:** This property only affects named range lookups. Cell address ranges like "A1:B5" are always resolved relative to the active sheet regardless of this setting.

**Sheet-scoped vs. workbook-scoped ranges:** Excel allows you to create named ranges at two levels: sheet-scoped ranges (which exist only on a specific sheet and can have duplicate names on different sheets) and workbook-scoped ranges (which are unique across the entire workbook). When using workbook scope (RangeScopeActiveSheet = 0), you can access sheet-scoped ranges by prefixing the range name with the sheet name (e.g., "Sheet1!RangeName").

### Syntax
`ExcelFile.RangeScopeActiveSheet ← scopeBoolean`

### Arguments
scopeBoolean - Boolean

>Value|Description
>--|--
>0|Use workbook scope
>1|Use active sheet scope (default)

### Result
Boolean

### Examples

**Using active sheet scope (default)**

When RangeScopeActiveSheet is set to 1 (the default), named ranges are looked up on the active sheet. This is useful when different sheets have ranges with the same name.

```
XL ← ExcelFile.Open 'c:\workbook.xlsx'
⍝ RangeScopeActiveSheet is 1 by default (active sheet scope)

⍝ Set the active sheet to Sheet1
XL.SetActiveSheet 'Sheet1'
⍝ Get data from the range named "SalesData" on Sheet1
Data1 ← XL.Get 'SalesData'

⍝ Set the active sheet to Sheet2
XL.SetActiveSheet 'Sheet2'
⍝ Get data from the range named "SalesData" on Sheet2
Data2 ← XL.Get 'SalesData'
```

**Using workbook scope**

When RangeScopeActiveSheet is set to 0, named ranges are looked up at the workbook level. If multiple sheets have ranges with the same name, you must specify the sheet name to identify which range to use.

```
XL ← ExcelFile.Open 'c:\workbook.xlsx'
⍝ Use workbook scope for range lookups
XL.RangeScopeActiveSheet ← Boolean.New 0

⍝ Access sheet-scoped ranges by specifying the sheet name
Data1 ← XL.Get 'Sheet1!SalesData'
Data2 ← XL.Get 'Sheet2!SalesData'

⍝ Access a workbook-scoped range (no sheet name needed)
Summary ← XL.Get 'AnnualSummary'
```

**Extracting row and column values with different scopes**

```
XL ← ExcelFile.Open 'c:\data.xlsx'

⍝ Using active sheet scope (default)
XL.SetActiveSheet 'January'
JanTotals ← XL.GetRowValues 'MonthTotals'

⍝ Switch to workbook scope to access ranges across sheets
XL.RangeScopeActiveSheet ← Boolean.New 0
JanTotals ← XL.GetRowValues 'January!MonthTotals'
FebTotals ← XL.GetRowValues 'February!MonthTotals'
```
