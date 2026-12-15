# payhisttimes90<span style="float:right;font-size:14pt;"> - Financial</span>

Result is the number of times 90 days or more delinquent in the last

### Examples
```
payhisttimes60 '001111233300000000'
payhisttimes60 '001111233300000000'
```

### Syntax

```
(Count) payhisttimes90 PayString
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Count | Numeric | Constant | Number of digits from the right to analyze. | Yes | 10000

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
PayString | Text | Constant, Field | Payment history string | No | 

### Result
Type: Numeric
