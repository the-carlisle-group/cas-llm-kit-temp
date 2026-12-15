# rangenz<span style="float:right;font-size:14pt;"> - Summary</span>

Returns the formatted low and high range for a numeric field. The low range will be the first value greater than zero.

### Examples
```
rangenz NUMFIELD 'P<$>CF16.2'
rangenz NUMFIELD 'M<(>N<)>CF16.2'
rangenz NUMFIELD 'K2CF16.2'
```

### Syntax

```
(Decorator) rangenz NumField (FmtString)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Decorator | Text | Constant | Separator decorator | Yes |  to 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field | Data | No | 
FmtString | Text | Constant | Format string | Yes | CI20

### Result
Type: Text

Formatted summary result
