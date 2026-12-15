# mode<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Return the most frequently occurring value (statistic). If more than one, choose the value which occurs first.

### Examples
```
mode STATE
mode ORIGTERM
mode STATE CURBAL
mode STATE (PROPTYPE in 'SF')
mode STATE CURBAL (PROPTYPE in 'SF')
```

### Syntax

```
mode AnyField (Weight) (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
AnyField | Numeric, Date, Boolean, Text | Field |  | No | 
Weight | Numeric | Field |  | Yes | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Value
