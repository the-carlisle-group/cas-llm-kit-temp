# defaultident<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Return which field the default function will use.

### Description

Validates a comma-separated list of field names against the current data dictionary. The function should be run prior to default to ensure the new field was not already created.

### Examples
```
defaultident 'ABC,STATE1,CURBAL,MTD,RATE'
```

### Syntax

```
defaultident 'FIELD1,FIELD2,FIELD3,...' 
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
FieldNames | Text | Constant | Comma-separated list of field names to validate. | No | 

### Result
Type: Text

Returns first valid field name from the list, or empty if none are found.
