# sum<span style="float:right;font-size:14pt;"> - Summary</span>

Sum the values in a field or expression.

### Examples
```
sum CURBAL
sum PRINCIPAL plus INTEREST
sum CURBAL (PROPTYPE in 'SF')
```

### Syntax

```
sum Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field, Constant | Numeric field to be summed. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Sum of the field.
