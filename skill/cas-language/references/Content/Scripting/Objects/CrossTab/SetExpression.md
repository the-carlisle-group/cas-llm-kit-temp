# SetExpression
Set a calculation layout for a CrossTab table. Can be a summary expression followed by a format string or a column statistics CAS item.

Method can take three types of inputs, see below.
### Syntax
`CrossTab.SetExpression expression format`

`CrossTab.SetExpression colStatsObject`

`CrossTab.SetExpression colStatsItem`

### Arguments
expression - CharString

> Summary expression

format - CharString

> Result format string

colStatsObject - ColStat

> Scripting ColStat object.

colStatsItem - CAS Item

> CAS column statistics item. Object resulting from CasItems.GetItem.


### Example

```
rs ← CasSession.GetCurrentFile '' 
ct ← CrossTab.New '' 
ct.RecordSet ← rs
ct.RowField ← 'STATE' 
ct.ColField ← 'OWNOCC' 
ct.SetExpression 'percent CURBAL' 'F10.3' 
ct.Execute ''
```

### Example

```
rs ← CasSession.GetCurrentFile ''  
ct ← CrossTab.New ''  
ct.RecordSet ← rs  
ct.RowField ← 'STATE'  
ct.ColField ← 'OWNOCC'     
colstat ← rs.GetItem '\System Folders\Column Statistics\Sample'
ct.SetExpression colstat
ct.Execute ''  
```
