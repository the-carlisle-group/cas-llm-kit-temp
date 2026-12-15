
# XMLImport

XML Document Import.

Used along with XML Import GUI object to bring in ULDD loan data.

### Example

```
RS ← CasSession.GetCurrentFile ''
LI ← RS.GetItem '\Imports\FNMA ULDD XML Import'
X ← XMLImport.New ''
X.ImportLayout ← LI
X.FileName ← CharString.New 'C:\Temp\Single FLoan #705100045'
X.ImportDirectory ← Boolean.New 0
RS2 ← X.Execute ''
RS.Show ''
```
