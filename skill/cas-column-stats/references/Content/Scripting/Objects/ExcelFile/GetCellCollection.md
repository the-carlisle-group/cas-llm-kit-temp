# GetCellCollection
Returns a Collection object containing Collections that represent each cell for the specified range. Each of the internal Collections has three items. The first one can be a CharString, DateStamp, or Numeric object representing the cell data. The second item is a CharString, object with the Cells actual range address. The last item is a CharString, with the Cells format string.

**Not recommend for ranges with many cells.**

### Syntax
`ExcelFile.GetCellCollection rangeString`

### Arguments
CharString - Text range representation. I.e. A1:B5

### Result
Collection

### Example

```
CL ← XL.GetCellCollection 'A1:B5'
 
((CL.Item 0).Item 0).Show ''
((CL.Item 0).Item 1).Show ''
((CL.Item 0).Item 2).Show ''
 
((CL.Item 1).Item 0).Show ''
((CL.Item 1).Item 1).Show ''
((CL.Item 1).Item 2).Show ''
```
