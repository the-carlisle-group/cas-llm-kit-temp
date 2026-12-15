# validzip<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Tests for ZIP code and state consistency.

### Description

Data sourced from zip-codes.com, current as of 12/01/2026 for CAS 7.0.508.

### Examples
```
validzip ZIP STATE
```

### Syntax

```
validzip ZipCode State
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ZipCode | Text | Field, Constant | 5-character Zip Code | No | 
State | Text | Field, Constant | 2-character standard postal state abbreviation | No | 

### Result
Type: Boolean

1 = Zip Code correct, 0 = Zip Code not correct
