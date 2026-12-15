# minfield<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Alias for low. Return the smallest value in a field or expression.

### Description

Returns the smallest value from a single field. Use the across operator to change the behavior to work across fields.

Function is an alias for low.

### Examples
```
minfield RATE
minfield RATE (RATETYPE in 'A')
```

### Syntax

```
minfield Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field | Numeric field to evaluate lowest value of. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Smallest value in the field.
