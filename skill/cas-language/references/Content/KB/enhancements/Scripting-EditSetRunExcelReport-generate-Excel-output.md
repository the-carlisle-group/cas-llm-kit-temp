# Scripting EditSet.RunExcelReport generate Excel output
RunExcelReport method will generate an ExcelFile object result. Method takes a single Boolean argument. Set 0 for summary and 1 for detail output.

Properties that override settings defined by the template item.

- KeyFields
- OmitZeroRows
- Basis

### Example
```
rs←CasSession.GetCurrentFile'' 
esi←rs.GetItem'\CAS Items\Edit Set\Underwriting Tests to Excel' 
es←EditSet.New'' 
es.EditSet←esi 
es.RecordSet←rs
es.Basis  ← 'Relative' 
ex←es.RunExcelReport 0
ex.Show'' 
```
