# SetColStats
Set column statistics in order to display statistic table in a summary report.

Method can take two types of inputs, see below.
### Syntax
`FieldCompare.SetColStats colStatsItem`

`FieldCompare.SetColStats colStatsObject`

### Arguments
colStatsItem - CAS Item

> CAS column statistics item. Object resulting from CasItems.GetItem.

colStatsObject - ColStat

> Scripting ColStat object.


### Example

```
rs1 ← CasSession.GetCurrentFile ''            
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS 6.0 Samples and Exercises\Samples\sample2.cas'                   
fc ← FieldCompare.New ''         
fc.RecordSet1 ← rs1         
fc.RecordSet2 ← rs2
fc.Key1 ← 'LOANID'         
fc.Key2 ← 'LOANID'  
fc.ShowSummaryTable ← 1 
fc.SetColStats RS.GetItem '\System Folders\Column Statistics\Sample #2' 
fc_rs ← FC.RunSummaryRecordSet ''              
fc_rs.Show ''  
```
