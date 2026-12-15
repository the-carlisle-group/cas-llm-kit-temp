# GetSelectionProperties
Return a PropertySpace

### Syntax
`RecordSet.GetSelectionProperties emptyString`

### Argument
emptyString

### Result
PropertySpace

PropertySpace with following items defined.

Name|Type|Description
--|--|--
GroupByFieldAddAllRecords|Boolean|Group by fields include all records
GroupByFields|StringList|Group by fields
GroupByPartitionAllowOverlapping|Boolean|Overlapping partition by statements or reference
GroupByPartitionByRef|Boolean|Group by partition reference
GroupByPartitionName|CharString|Partition reference name
GroupByPartitionStatements|RecordSet|Local partition statements
GroupByType|CharString|Grouping apply type
OmitApply|Boolean|Omit enabled
OmitReverse|Boolean|Reverse omit statements
OmitStatements|RecordSet|Omit statements
SelectionApply|Boolean|Selection enabled
SelectionReverse|Boolean|Reverse selection statements
SelectionStatements|RecordSet|Selection statements

### Example

```
RS ← CasSession.GetCurrentFile ''
PS ← RS.GetSelectionProperties ''
PS.GroupByPartitionStatements.Show ''
```
