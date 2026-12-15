# floor<span style="float:right;font-size:14pt;"> - Arithmetic</span>

Round down (truncate) a numeric field or round down to the nearest multiple of some factor.

### Examples
```
floor 5.73
floor RATE
.01 floor RATE
.125 floor 6.42
```

### Syntax

```
(Multiple) floor NumericField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Multiple | Numeric | Field, Constant | Factor to round down to (default is 1 for simple truncation). | Yes | 1

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumericField | Numeric | Field |  | No | 

### Result
Type: Numeric

Rounded down numeric field.
