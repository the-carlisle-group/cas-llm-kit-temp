# sumchars<span style="float:right;font-size:14pt;"> - Text</span>

Count the number of occurrences of particular characters in a field.

### Examples
```
PAYHIST sumchars '01'
12 minus PAYHIST sumchars '01'
```

### Syntax

```
TextField sumchars 'CharList'
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Raw Data | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CharList | Text | Constant | List of characters to count | No | 

### Result
Type: Numeric
