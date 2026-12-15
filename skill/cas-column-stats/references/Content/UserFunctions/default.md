# default<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Default the value of the entire field if the field(s) do not exist. The field list is evaluated from left to right.

### Description

Default field should always be listed first when more than one field is evaluated.

Helpful for populating a file with a minimum set of fields.

The first valid field will be used if a list of fields is provided.

### Examples
```
default 'ORIGTERM' 360
default 'LTV' (100 times CURBAL eq APPVAL)
default 'RATETYPE' 'F'
default 'CURBAL,CBAL,CUR_BAL' 0
```

### Syntax

```
default 'FieldNames' Expression
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
FieldNames | Text | Constant | Comma-separated list of fields to check if exist. | No | 
Expression | Text, Boolean, Numeric, Date | Constant | Expression or constant result value if no default field exists. | No | 

### Result
Type: Text, Numeric, Date, Boolean

Value type same as result.
