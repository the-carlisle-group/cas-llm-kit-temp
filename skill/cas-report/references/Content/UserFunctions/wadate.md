# wadate<span style="float:right;font-size:14pt;"> - Summary, Date</span>

Calculate a weighted average date.

### Description

Note: Negative values are not permitted in the weighting field.

The result will be rounded to the nearest whole day.

### Examples
```
wadate MATDATE CURBAL  
wadate (ORIGDATE mplus 360) CURBAL  
wadate NRADATE CURBAL (RATETYPE in 'A')
```

### Syntax

```
(Option) wadate DateField Weight (SelectionStatement)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Option | Numeric | Constant | 0 - Include days in calculation; 1 - Disregard days in calculation | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field |  | No | 
Weight | Numeric | Field |  | Yes | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Date

yyyymmdd
