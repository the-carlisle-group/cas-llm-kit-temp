# rcc<span style="float:right;font-size:14pt;"> - Relational</span>

Determines if field values fall within a numeric range, including the lower and upper bounds.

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
RATE rcc 5 6
(RATE ge 5) and (RATE le 6)
```

### Syntax

```
NumField rcc LowerBound UpperBound
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field, Constant |  | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LowerBound | Numeric | Constant, Field | Lower Bound (included in range) | No | 
UpperBound | Numeric | Constant, Field | Upper Bound (included in range) | No | 

### Result
Type: Boolean

1=inside the range, 0=outside the range
