# SaveAsPDF
Save the current active sheet as a PDF file. Method uses the CAS PDF printer, which must be correctly installed.

### Syntax
`ExcelFile.SaveAsPDF path`

### Argument
path - Full path with .pdf extension.

### Result
N/A

### Example

```
IN ← CharString.New 'c:\temp\xlrep.xlsx'
OUT ← CharString.New 'c:\temp\rep.pdf'
XL ← ExcelFile.Open IN
XL.SaveAsPDF OUT
```
