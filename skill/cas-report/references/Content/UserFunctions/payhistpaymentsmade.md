# payhistpaymentsmade<span style="float:right;font-size:14pt;"> - Financial</span>

Return a corresponding string indicating the number of payments made in each period. An invalid payment string yields an asterisk.

### Examples
```
payhistpaymentsmade '000000000000'
payhistpaymentsmade '001111230000'
payhistpaymentsmade '0011X1230000'
```

### Syntax

```
payhistpaymentsmade PayString
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
PayString | Text | Constant, Field | Payment history string | No | 

### Result
Type: Text
