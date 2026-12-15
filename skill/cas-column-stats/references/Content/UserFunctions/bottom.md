# bottom<span style="float:right;font-size:14pt;"> - Summary</span>

Return statistics on the most frequently occurring records.

### Examples
```
1 bottom 3 STATE CURBAL
1 bottom 3 STATE
1 bottom 3 STATE CURBAL (LIENPOS in '2')
```

### Syntax

```
ResultType bottom Count TextField (Weight)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ResultType | Numeric | Constant | Result type.  See full help for details. | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Count | Numeric | Constant | Number of bottom values to return | No | 
TextField | Text | Field | Text field to analyze for frequency | No | 
Weight | Numeric | Field | Weighting field (default is record count) | Yes | 1

### Result
Type: Text

List of the bottom values.
