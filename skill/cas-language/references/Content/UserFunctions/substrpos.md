# substrpos<span style="float:right;font-size:14pt;"> - Text</span>

Locate the starting position of a substring in a field.

### Examples
```
substrpos 'ABC' 'BC' 
substrpos 'ABC' 'XY' 
```

### Syntax

```
substrpos TextField 'string' (StartPosition)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Raw Data | No | 
SearchString | Text | Field, Constant | Search string | No | 
StartPosition | Numeric | Field, Constant |  | Yes | 1

### Result
Type: Numeric

 Location of string in each row
