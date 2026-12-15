# HeaderRow

The HeaderRow property contains a StringList with the displayed text values from the header row when a RecordSet is created from an Excel range using ExcelFile.Get or ExcelFile.GetRecordSet methods. The text values are exactly as displayed in Excel, respecting all cell formatting.

When importing Excel data, the first row is typically used as field names (column headers). The HeaderRow property captures the displayed text from that header row, allowing you to compare the original cell values as displayed in Excel against how they were converted into field names.

### Syntax
`value ← RecordSet.HeaderRow`

### Result
StringList

### Example

```
XL ← ExcelFile.Open 'c:\data\sales.xlsx'
RS ← XL.Get 'A1:D100'

⍝ Examine the header row
Header ← RS.HeaderRow

⍝ Display first header value
FirstHeader ← Header.Item 0
FirstHeader.Show ''
```
