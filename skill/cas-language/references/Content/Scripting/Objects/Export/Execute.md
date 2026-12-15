# Execute

Execute method will export the data to the file type and layout specified by the ExportLayout. The Export will ignore Global Selection criteria but will honor local Selection Criteria.

\* Export to Delimited or Flat ASCII can give an error (Export Failed) when Layout definitions are missing a format string.

### Example

```
rs ← CasSession.GetCurrentFile ''
exi ← rs.GetItem '\CAS Items\FNMA Export'
exp ← Export.New ''
exp.ExportLayout ← exi
exp.FileName ← 'c:\temp\export.xlsx'
exp.RecordSet ← rs
exp.Execute ''
```
