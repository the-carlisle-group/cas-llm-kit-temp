# SetColStats
Sets column statistics.

### Syntax
`MultilevelPooling.SetColStats colStatsItem`

`MultilevelPooling.SetColStats colStatsObject`

### Argument
colStatsItem - CAS Item

> CAS column statistics item. Object resulting from CasItems.GetItem
>  
colStatsObject - ColStat 

> Scripting ColStat object

### Result 
N/A

### Example

```
rs ← CasSession.GetCurrentFile ''
cs ← rs.GetItem '\System Folders\Column Statistics\Sample #2'

mlp ← MultilevelPooling.New ''
mlp.AddFieldBreak 'PROPTYPE' 1 
mlp.AddFieldBreak 'Rate' R                
mlp.SetColStats cs
```
