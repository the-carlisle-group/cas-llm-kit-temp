# roundup<span style="float:right;font-size:14pt;"> - Arithmetic</span>

Round up a number to the next highest integer or to the nearest multiple of some factor.

### Examples
```
roundup RATE
roundup 5.1 6
roundup 5.9 6
.125 roundup 11.79
```

### Syntax

```
(Multiple) roundup NumericField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Multiple | Numeric | Field, Constant | Factor to round up to (default is 1 for rounding to next integer). | Yes | 1

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumericField | Numeric | Field |  | No | 

### Result
Type: Numeric

Rounded up numeric field.
