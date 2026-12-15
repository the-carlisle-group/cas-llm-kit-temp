# GetSelectionStatements
Get global selection criteria select statements.

### Syntax
`RecordSet.GetSelectionStatements emptyString`

### Argument
emptyString

### Result
RecordSet

Name|Description
--|--
ON|Statement enabled
EXP|Selection expression
DESC|Selection description

### Example

```
RS ← CasSession.GetCurrentFile ''
RS_Sel ← RS.GetSelectionStatements ''
```
