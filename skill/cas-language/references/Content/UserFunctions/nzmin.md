# nzmin<span style="float:right;font-size:14pt;"> - Arithmetic</span>

Choose the smaller value, ignoring zeros.

### Examples
```
PRPRICE nzmin PROPVAL 
5 nzmin 4 
0 nzmin 3 
0 nzmin 0 
```

### Syntax

```
NumField1 min NumField2
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField1 | Numeric | Field, Constant | Numeric Field | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField2 | Numeric | Field, Constant | Numeric Field | No | 

### Result
Type: Numeric

Smaller of the non-zero values.
