# GetRowRangeByIndex
Get single row range from another defined range.  I.e. A1:D10 get A2:D2.

### Syntax
`ExcelFile.GetRowRangeByIndex range index`

### Argument
range - CharString

>CharString specifying the Excel range.
>
>**Important:** Sheet-qualified syntax (e.g., `'SheetName'!A1:D10'`) is not supported for cell addresses. To access a range on a non-active sheet, use [SetActiveSheet](SetActiveSheet.md) first.

index - Numeric

### Result
CharString

### Example

```
rs ← CasSession.GetCurrentFile ''
xl ← ExcelFile.New ''
rg ← xl.PutRecordSet rs

rc ← xl.GetRowRangeByIndex rg 3
rc.Show ''
```
