# nzwa<span style="float:right;font-size:14pt;"> - Summary</span>

Compute the weighted average of a field or expression, excluding zeros.

### Description

A weighted average without a weight returns an average.

### Examples
```
nzwa RATE CURBAL 
nzwa ORIGRATE ORIGBAL 
nzwa (SPREAD plus INDEX) CURBAL 
nzwa RATE CURBAL (RATETYPE in 'F') 
```

### Syntax

```
nzwa Field WeightField (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field | Numeric field to be averaged. | No | 
WeightField | Numeric | Field | Numeric weight field. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 

### Result
Type: Numeric

Non-zero weighted average.
