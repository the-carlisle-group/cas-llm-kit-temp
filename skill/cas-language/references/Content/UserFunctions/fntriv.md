# fntriv<span style="float:right;font-size:14pt;"> - Summary</span>

First non-blank or non-zero item in a field.

### Examples
```
fntriv LIEN2AMOUNT
```

### Syntax

```
fntriv Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field, Constant | Numeric field to check for first non-trivial value | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

M
