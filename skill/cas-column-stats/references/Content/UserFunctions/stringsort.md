# stringsort<span style="float:right;font-size:14pt;"> - Text</span>

Sorts delimited values within each row of a column. The sorting is case-insensitive.

### Examples
```
',' stringsort FIELD 1 
```

### Syntax

```
(Delimiter) stringsort TextField Direction
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Delimiter | Text | Constant |  | Yes | ,

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Numeric | Field, Constant | Raw Data | No | 
Integer | Numeric | Constant |  0 = sort up, 1 = sort down. | No | 

### Result
Type: Text

Sorted string.
