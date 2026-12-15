# nzwadate<span style="float:right;font-size:14pt;"> - Summary</span>

Calculate an 'average' date excluding zero.

### Examples
```
nzwadate MATDATE CURBAL
nzwadate (ORIGDATE mplus 360) CURBAL
nzwadate NRADATE CURBAL (RATETYPE in 'A')
```

### Syntax

```
nzwa DateField (Weight) (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field | Result is same day as the rate adjustment date | No | 
Weight | Numeric | Field | Result is same day as the rate adjustment date | Yes | 1
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Date

Average Date
