# eq<span style="float:right;font-size:14pt;"> - Relational</span>

Test if two values are exactly equal. Case-sensitive for text.

### Description

Tests whether two values are exactly equal. Both values must be the same type (Text, Numeric, Date, or Boolean), and text comparison is case-sensitive. To check if a value matches any item in a list, use 'in' instead.

### Examples
```
RATE eq ORIGRATE
ORIGTERM eq 180
NEWPROP eq OLDPROP
LOANID eq '1000045'
2 eq 1 2 3
```

### Syntax

```
LeftInput eq RightInput
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LeftInput | Text, Date, Numeric, Boolean | Field, Constant | Value to compare | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
RightInput | Text, Date, Numeric, Boolean | Field, Constant | Value to compare against (must be same type as left value) | No | 

### Result
Type: Boolean

1 if equal; 0 if not equal
