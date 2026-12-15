# maxfield<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Alias for high. Return the largest value in a field or expression.

### Description

Returns the largest value from a single field. Use the across operator to change the behavior to work across fields.

Function is an alias for high.

### Examples
```
maxfield RATE
maxfield RATE (RATETYPE in 'A')
```

### Syntax

```
maxfield Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field | Numeric field to evaluate highest value of. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Largest value in the field.
