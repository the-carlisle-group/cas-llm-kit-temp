# payhistclean<span style="float:right;font-size:14pt;"> - Financial</span>

Result is a paystring forced to be valid. A worst-case scenario is assumed.

### Description

Non-digit characters, including non-trailing blanks, are assumed to be 9.

If two consecutive digits conflict, the larger is assumed to be correct, and the digits leading up to the larger digit are increased accordingly.

It is often useful to replace specific characters with specific digits in the string before applying this function.

### Examples
```
payhistclean'000012500000'
payhistclean'001234500000'
```

### Syntax

```
payhistclean PayString
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
PayString | Text | Constant, Field | Payment history string | No | 

### Result
Type: Text

Result is a paystring forced to be valid.
