# badcodes<span style="float:right;font-size:14pt;"> - Text</span>

Flag 'bad' code values. Check if values in a field are invalid codes (as defined in the 'Field Codes' table).

### Examples
```
badcodes 'PROPTYPE'
```

### Syntax

```
badcodes 'FieldCodeTableName'
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
FieldCodeTableName | Text | Constant | Name of Field Code Table | No | 

### Result
Type: Boolean

Boolean field: 0 = Valid, 1 = Invalid.
