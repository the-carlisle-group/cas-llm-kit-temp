# combine<span style="float:right;font-size:14pt;"> - Text, Miscellaneous</span>

The combine function concatenates one or more fields or strings together.

### Examples
```
combine 'CAT' 'FISH'
combine FIELD1 FIELD2 'TEST' FIELD3
'Delimiter=||\,||,KeepTrailingBlanks=false' combine CHARFIELD1 CHARFIELD2 'TEST' CHARFIELD3
```

### Syntax

```
(Options) combine Field1 Field2 (Field3) ...
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Options | Text | Constant | Comma separated list of name-value pairs.  Currently support: Delimiter and KeepTrailingBlanks | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field1 | Text | Constant, Field | Text data | No | 
Field2 | Text | Constant, Field | Text data | Yes | 
Field3 | Text | Constant, Field | Text data | Yes | 

### Result
Type: Text

Concatenated strings
