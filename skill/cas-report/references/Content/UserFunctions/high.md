# high<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Return the highest / maximum / greatest value in a field or expression.

### Description

Returns the largest value from a single field. Use the across operator to change the behavior to work across fields.

<h5>Example: high across AVM_APPVAL ORIGAPPVAL SALEPRICE</h5>

#### Function Input Examples
Result|AVM_APPVAL|ORIGAPPVAL|SALEPRICE
 -- |  -- |  -- |  --
175000|150000|175000|165000
925000|900000|925000|850000
730000|730000|725000|730000
450000|0|450000|450000

### Examples
```
high RATE
high INDEX plus MARGIN
high MARGIN (RATETYPE in 'A')
high across AVM_APPVAL ORIGAPPVAL SALEPRICE
```

### Syntax

```
high Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field | Numeric field to be evaluate highest value of. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Largest selected value in the field
