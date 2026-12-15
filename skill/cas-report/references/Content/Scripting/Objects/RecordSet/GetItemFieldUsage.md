# GetItemFieldUsage
Returns field usage details for CAS Report items.

Supported Objects:

- CAS Report

Global and Local selection criteria are omitted from the results.

Results and layout of this method are subject to change in future releases.

### Syntax
`RecordSet.GetItemFieldUsage item output`

### Arguments
item - CAS Object

>CAS Report item from RecordSet.GetItem.

output - Boolean

>1 returns an ExcelFile object. 0 returns a RecordSet object.

### Result
RecordSet|ExcelFile

Field|Description
--|--
OBJECT_NAME|Main object name
FIELD_NAME|Field name
EXISTS_IN_CAS_FILE|Does the field exist in the current RecordSet
ITEM_NAME|Item title where the field is used
ITEM_TYPE|CAS Object type
GRID_LINE|Corresponding grid line of the expression. -1 if not applicable
LOCATION|Where in the report the field occurs
EXPRESSION|Expression that contains the field
OBJECT_PATH|Path of object
REFERENCED_ITEM_PATH|Path to referenced object if items such as CrossTab use a reference
SYSTEM_FOLDER_ITEM_NAME|Name of System Folder item if Column Stats or Partitions are referenced

### Example

```
rs ← CasSession.GetCurrentFile ''

⍝ Single CAS Report item
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report'
rep ← rs.GetItemFieldUsage item 1
rep.Show ''
```
