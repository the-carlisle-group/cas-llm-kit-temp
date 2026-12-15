# PutCellCollection

Put a Cell Collection structure back into Excel. See GetCellCollection

### Syntax
ExcelFile.PutCellCollection coll

### Arguments
coll - Collection

### Result
N/A

### Example
```
CL ← XL.GetCellCollection 'A1:B5'

((CL.Item 0).Item 0).Add 'TEST1'

((CL.Item 1).Item 0).Add 'TEST2'

XL.PutCellCollection CL
```
