# payhistpaymentmade<span style="float:right;font-size:14pt;"> - Financial</span>

Result is a corresponding string of 0's and 1's indicating if payment was made in that period or not. An invalid payment string yields an asterisk.

### Examples
```
payhistpaymentmade '000000000000'
payhistpaymentmade '001111230000'
payhistpaymentmade '0011X1230000'
```

### Syntax

```
payhistpaymentmade PayString
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
PayString | Text | Constant, Field | Payment history string | No | 

### Result
Type: Text
