# rounddown<span style="float:right;font-size:14pt;"> - Arithmetic</span>

Round down (truncate) a numeric field or round down to the nearest multiple of some factor.

### Examples
```
rounddown 5.73
rounddown RATE
.01 rounddown RATE
.125 rounddown 6.42
```

### Syntax

```
(Multiple) rounddown NumericField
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
