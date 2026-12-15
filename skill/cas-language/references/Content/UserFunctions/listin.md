# listin<span style="float:right;font-size:14pt;"> - Relational</span>

'listin' is similar to 'in', except 'listin' expects the left argument to be a text field with multiple values separated by commas. If the left argument contains only a single value, then 'listin' is equivalent to 'in'.

### Description

Note: ALL BLANKS ARE IGNORED.

### Examples
```
ERRORLIST listin 'E1'
ERRORLIST listin 'E1,E10'
```

### Syntax

```
TextField listin TextStr1
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Contains multiple items delimited by commas. | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextStr | Text | Field, Constant | Single or list of comma separated values | No | 

### Result
Type: Boolean

1=at least one item in field is in list; 0 otherwise
