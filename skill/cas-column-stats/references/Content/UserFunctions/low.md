# low<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Return the lowest, minimum, or smallest value in a field or expression.

### Description

Low returns the smallest value from a single field. Use the across operator to change the behavior to work across fields.

<h5>Example: low across AVM_APPVAL ORIGAPPVAL SALEPRICE</h5>

#### Function Input Examples
Result|AVM_APPVAL|ORIGAPPVAL|SALEPRICE
 -- |  -- |  -- |  --
150000|150000|175000|165000
850000|900000|925000|850000
725000|730000|725000|730000
0|0|450000|450000

### Examples
```
low (2 3 5 1 2)
low (2 3 5 1 2)(1 1 0 0 1)
low RATE
low INDEX plus MARGIN
low MARGIN (RATETYPE in 'A')
low across AVM_APPVAL ORIGAPPVAL SALEPRICE
```

### Syntax

```
low Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field | Numeric field to evaluate lowest value of. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Smallest value in the Numeric field.
