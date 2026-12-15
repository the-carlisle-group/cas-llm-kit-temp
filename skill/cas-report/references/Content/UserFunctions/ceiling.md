# ceiling<span style="float:right;font-size:14pt;"> - Arithmetic</span>

Round up a number to the next highest integer or to the nearest multiple of some factor.

### Examples
```
ceiling RATE
ceiling 5.1 6
ceiling 5.9 6
.125 ceiling 11.79
```

### Syntax

```
(Multiple) ceiling NumericField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Multiple | Numeric | Field, Constant | Multiple to round to | Yes | 1

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumericField | Numeric | Field |  | No | 

### Result
Type: Numeric

Rounded up numeric field.
