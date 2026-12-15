# range<span style="float:right;font-size:14pt;"> - Summary</span>

Return the formatted low and high range for a numeric field, optionally filtered by a selection vector.

### Description

Returns a formatted string showing the minimum and maximum values of a numeric field, separated by a customizable decorator.

When two arguments are provided, if the second is a boolean field it is treated as a selection vector; if it is text it is treated as a format string.

### Examples
```
range NUMFIELD 'P<$>CF16.2'
range NUMFIELD 'M<(>N<)>CF16.2'
' - ' range NUMFIELD
' - ' range NUMFIELD 'M<(>N<)>CF16.2'
range NUMFIELD (STATE eq 'VA')
range NUMFIELD 'CF12.2' (STATE eq 'VA')
' thru ' range NUMFIELD 'P<$>CF12.2' (AMOUNT gt 0)
```

### Syntax

```
(Decorator) range NumField (FmtString) (Selection)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Decorator | Text | Constant | Separator decorator | Yes |  to 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field | Numeric field or calculated result to compute range for | No | 
FmtString | Text | Constant | APL ⎕FMT format specification for number display. If &#39;M&lt;...&gt;&#39; prefix is omitted, &#39;M&lt;-&gt;&#39; is automatically prepended. | Yes | M&lt;-&gt;CI20
Selection | Boolean | Field | Boolean selection vector to filter which records are included in the range calculation. Can be a boolean field or a boolean expression. | Yes | 1 (all records)

### Result
Type: Text

Formatted summary result
