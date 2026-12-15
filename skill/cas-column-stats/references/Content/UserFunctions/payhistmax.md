# payhistmax<span style="float:right;font-size:14pt;"> - Financial</span>

Maximum numeric digit.

### Description

Right argument is mortgage payment history text field. Result is a paystring forced to be valid.

Non-digit characters, including non-trailing blanks, are assumed to be 0

### Examples
```
payhistmax '000012500700'
payhistmax '00 0125000000000X'
```

### Syntax

```
payhistmax PayString
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
PayString | Text | Constant, Field | Payment history string | No | 

### Result
Type: Numeric

Result is maximum single numeric digit.
