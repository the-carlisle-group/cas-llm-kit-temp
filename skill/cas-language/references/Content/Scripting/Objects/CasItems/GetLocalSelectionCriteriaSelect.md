
# GetLocalSelectionCriteriaSelect
Get all Local Selection Statements of an items Select tab. 

### Syntax
`CasItems.GetLocalSelectionCriteriaSelect item`

### Arguments
item - CAS Binary Item

### Result
RecordSet

 Name |Type| Description 
 -- | -- | --
 ON| Boolean| 1 if ON     
 EXP| CharString | Expression  
 DESC | CharString | Description 

### Example

```
RS ← CasSession.GetCurrentFile ''
item ← cs.GetItem '\CAS Items\Table Report\Wide Sample'
sc ← CasItems.GetLocalSelectionCriteriaSelect item
sc.Show 'Selection Criteria'
```
