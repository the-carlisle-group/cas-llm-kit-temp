# SetFieldCode
Define a partition for RecordSet.RunCASReport results.

Partitioned output to PDF is supported for the following:

- CAS Report
- Cross Tab
- MultiLevel Pooling.

*Local selection criteria settings will be overwritten with defaults.*

### Syntax
`RecordSet.SetReportPartition partition overlap`

### Arguments
partition - Partition|RecordSet

> Partition - CAS Partition object from RecordSet.GetItem.
>
> RecordSet - Three Column Records defining partition properties.
>

> Name|Type|Value
> --|--|--
> ONOFF|Numeric|Numeric column indicating if the row is included
> EXP|Text|Selection Expression
> DESC|Text|Selection Description

overlap - Boolean

>Allow overlapping partition

### Example

```
⍝ Using existing partition
rs ← CasSession.GetCurrentFile ''
part ← rs.GetItem '\System Folders\Partitions\RateType'
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report'
overlap ← Boolean.New 1
rs.SetReportPartition part overlap
rep ← rs.RunCASReport item 'Excel'
rep.Show ''
```

```
⍝ Using script built partition
rs←CasSession.GetCurrentFile ''
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report'
overlap←Boolean.New 1
EXP←StringList.New ''
EXP.AddString 'RATE lt 6'
EXP.AddString 'RATE ge 6'
EXP.AddString 'all'
EXP←EXP.ToField ''
EXP.Name←'EXP'
DESC←StringList.New ''
DESC.AddString 'Less than 6'
DESC.AddString 'Other'
DESC.AddString 'All'

DESC←DESC.ToField ''
DESC.Name←'DESC'
part←RecordSet.New ''
part.AddColumn EXP
part.AddColumn DESC
part.AddNumericField  'ONOFF' 1
rs.SetReportPartition part overlap

rep←rs.RunCASReport item'Excel'
rep.Show ''
```
