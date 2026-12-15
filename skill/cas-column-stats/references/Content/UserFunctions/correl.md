# correl<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Correlation coefficient between two fields (-1 <= r <= 1)

### Examples
```
FICO correl LTV
RATE correl FICO
```

### Syntax

```
Sample1 correl Sample2
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Sample1 | Numeric | Field | First numeric field for correlation | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Sample2 | Numeric | Field | Second numeric field for correlation (must be same size as Sample1) | No | 

### Result
Type: Numeric
