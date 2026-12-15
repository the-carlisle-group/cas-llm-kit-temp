# GetColumnRangeByIndex
Get single column range from another defined range.  I.e. A1:D10 get A1:A10.

### Syntax
`ExcelFile.GetColumnRangeByIndex range index`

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

rc ← xl.GetColumnRangeByIndex rg 3
rc.Show ''
```
