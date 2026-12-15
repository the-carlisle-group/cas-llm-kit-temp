
# ExcelChart
Generate Excel charts

### Example

```
RS ← CasSession.GetCurrentFile ''
F ← Frequency.New ''
F.RecordSet ← RS
F.Field ← 'STATE'
F.ColStats ← RS.GetItem '\System Folders\Column Statistics\Sample'
FR ← F.Execute ''
FR.Show ''
 
 
XL ← ExcelFile.New ''
C ← ExcelChart.New XL
C.Placement ← CharString.New 'New'
C.ChartName ← CharString.New 'Some Name'
C.ChartType ← CharString.New 'Pie'
C.RecordSet ← FR
C.LabelsFieldName ← CharString.New 'STATE'
C.SeriesFieldNames ← StringList.New 'COUNT'
C.SeriesNames ← StringList.New ('Count')
C.Execute ''
XL.Show ''
```
