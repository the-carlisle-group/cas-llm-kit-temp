# lownz<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Smallest value of a field or expression that is greater than zero.

### Description

Result will be zero if all values are zero or less than zero.

Use the across operator to get the smallest non-zero value across multiple columns.

<h5>Example: lownz across AVM_APPVAL ORIGAPPVAL SALEPRICE</h5>

#### Function Input Example
Result|AVM_APPVAL|ORIGAPPVAL|SALEPRICE
 -- |  -- |  -- |  --
150000|150000|175000|165000
850000|900000|925000|850000
725000|730000|725000|730000
450000|0|450000|450000

### Examples
```
lownz (2 3 0 5 1 2)
lownz RATE
lownz INDEX plus MARGIN
lownz MARGIN (RATETYPE in 'A')
lownz across AVM_APPVAL ORIGAPPVAL SALEPRICE
```

### Syntax

```
lownz NumField (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field |  | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Smallest value of a Numeric field that is greater than zero.
