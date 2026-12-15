# scale<span style="float:right;font-size:14pt;"> - Arithmetic</span>

Move the decimal in a numeric field.

### Examples
```
 2 scale PANDI  
3 scale 8.175  
(-3) scale 8.175  
```

### Syntax

```
MoveCount scale NumField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
MoveCount | Numeric | Field, Constant | Number of decimal places (+= move right, -= move left) | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field, Constant | Raw Data | No | 

### Result
Type: Numeric
