# InsertRecordSet

This method inserts the data (without column titles) of a RecordSet into an Excel spreadsheet at a specified cell. The cell specification may be in 'A1:B1' format, or a named range. In either case it must refer to a single cell. For example, to insert the data in RecordSet R at cell 'B10':

### Example

```
XL.InsertRecordSet 'B10' R
```

The method returns a shy result of a CharString object that contains the Excel range of the data block.

### Example

```
range ← XL.InsertRecordSet 'B10' R 
range.Show ''
```

In general, there should be four formatted rows in the spreadsheet to receive the record set data. The first row has the column titles, the 2nd and 3rd row are formatted identically to receive the record set data, and the 4th row contains any footer or summary functions. The reason two rows are required as a holding place for the data is to allow you to define summary functions in Excel on the 4th row. This method expects the cell address of the 2nd row, where it will start placing data.

See also the Put method.
