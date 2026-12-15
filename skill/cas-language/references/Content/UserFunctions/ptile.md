# ptile<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Find the nth percentile of a set of data. The 25th percentile is the first quartile; the 50th percentile is the median; the 75th percentile is the third quartile.

### Examples
```
ptile CURBAL 50
ptile CURBAL 25
ptile CURBAL 80
ptile CURBAL 30
ptile CURBAL 50 (RATETYPE in 'A')
```

### Syntax

```
ptile NumField nn (SelectionStatement∣Weight)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field, Constant |  | No | 
nn | Numeric | Field, Constant |  | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1
Weight | Numeric | Field, Constant |  | No | 

### Result
Type: Numeric

nth percentile of the field
