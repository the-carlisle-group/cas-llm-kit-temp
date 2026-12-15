# between<span style="float:right;font-size:14pt;"> - Relational</span>

Select values within an interval, not including the bounds. Order of bounds makes no difference.

### Description

Determine if a value falls within a range. The range functions differ in whether the lower and upper values are counted as inside the range.

#### Range functions
Function|Lower value|Upper value|Same as
 -- |  -- |  -- |  --
[rcc](#Content/UserFunctions/rcc)|Included|Included|(NumField ge LowerBound) and (NumField le UpperBound)
[rco](#Content/UserFunctions/rco)|Included|Not included|(NumField ge LowerBound) and (NumField lt UpperBound)
[roc](#Content/UserFunctions/roc)|Not included|Included|(NumField gt LowerBound) and (NumField le UpperBound)
[roo](#Content/UserFunctions/roo)|Not included|Not included|(NumField gt LowerBound) and (NumField lt UpperBound)
[include](#Content/UserFunctions/include)|Included|Included|rcc, with the two values in either order
[between](#Content/UserFunctions/between)|Not included|Not included|roo, with the two values in either order

#### Reading the function names

 - The letters after r (range) apply to the lower value, then the upper value.
 - c means closed (the value is included). o means open (the value is not included).
 - include and between accept the two values in either order.

### Examples
```
RATE between 5 10
1 2 3 4 5 between 2 4
today between ORIGDATE MATDATE
```

### Syntax

```
NumField between Bound1 Bound2
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field | Numeric field between Bound1 Bound2 | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Bound1 | Numeric | Field, Constant | Usually lower bound | No | 
Bound2 | Numeric | Field, Constant | Usually upper bound | No | 

### Result
Type: Numeric

1 = Inside interval; 0 = outside or on boundary.
