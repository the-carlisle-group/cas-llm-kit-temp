# GetPropertyList
Get list of current properties

### Syntax
`PropertySpace.GetPropertyList emptyString`

### Argument
emptyString

### Result
RecordSet

Name|Description
--|--
NAME|Property name
TYPE|Property object type
DESCRIPTION|Optional property description

### Example

```
RS ← CasSession.GetCurrentFile ''
SP ← RS.GetSelectionProperties ''
SL ← SP.GetPropertyList ''
SL.Show ''
```
