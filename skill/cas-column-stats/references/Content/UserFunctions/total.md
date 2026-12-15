# total<span style="float:right;font-size:14pt;"> - Summary</span>

Sum the values in a field or expression.

### Examples
```
total CURBAL
total PRINCIPAL plus INTEREST
total CURBAL (PROPTYPE in 'SF')
```

### Syntax

```
total Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field, Constant | Numeric field to be summed. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Total (sum) of the field.
