# Scripting RecordSet.RunCASReport new ExcelFile output option
RecordSet.RunCASReport has a new output option, ExcelFile that will generate an ExcelFile Object with the results. Field Comparison is enhanced to support the output type.

### Example
```
rs ← CasSession.GetCurrentFile''
rpi ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report'
rp ← rs.RunCASReport rpi 'ExcelFile'
rp.Show 1
```
