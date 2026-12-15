# wa<span style="float:right;font-size:14pt;"> - Summary</span>

Weighted average of a field or expression.

### Description

Negative weight values are not allowed and will result in an error.

A weighted average without a weight returns an average.

<a href="https://v7x.carlislegroup.com/help/index.html#Content/KB/negative-weighted-averages" target="_blank">Click here for more details...</a>

### Examples
```
wa RATE CURBAL
wa ORIGRATE ORIGBAL 
wa ORIGRATE ORIGBAL (ORIGBAL gt 0)
wa (SPREAD plus INDEX) CURBAL 
wa RATE CURBAL (RATETYPE in 'F')
```

### Syntax

```
wa Field WeightField (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field, Constant | Numeric field to be averaged. | No | 
WeightField | Numeric | Field, Constant | Numeric weight field. | No | 1
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric
