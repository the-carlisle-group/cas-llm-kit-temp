# normdist<span style="float:right;font-size:14pt;"> - Statistical</span>

Return the normal cumulative distribution for the specified mean and standard deviation. If mean and/or standard deviation are not specified, calculates the sample mean and standard deviation from the data.

### Examples
```
normdist FIELD 
0 10 3 normdist 12 
1 10 3 normdist 12 
```

### Syntax

```
(CumulativeFlag) (Mean) (StdDev) normdist NumField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CumulativeFlag | Boolean | Constant | Cumulative is a logical value | Yes | 1
Mean | Numeric | Field, Constant | NC Arithmetic mean of the distribution | Yes | mean
StdDev | Numeric | Field, Constant |  | Yes | sdev

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field | Data | No | 

### Result
Type: Numeric

Probability that a normal random variable is less than the right argument.
