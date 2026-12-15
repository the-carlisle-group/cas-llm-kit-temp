# codecheck<span style="float:right;font-size:14pt;"> - Text</span>

Check if values in a field are valid codes as defined in the 'Field Codes' table. Note that you must use quotes around the field name.

### Examples
```
codecheck 'PROPTYPE' PROPTYPE
```

### Syntax

```
codecheck FieldName Field
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
KeyField | Text | Constant | Name of field (in quotes) to check against Field Codes table | No | 
Field | Text | Field | Field containing values to validate | No | 

### Result
Type: Boolean

1 = Valid and 0 = invalid.
