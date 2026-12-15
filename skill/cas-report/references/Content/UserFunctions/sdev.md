# sdev<span style="float:right;font-size:14pt;"> - Statistical, Summary</span>

Sample standard deviation from the mean.

### Examples
```
sdev RATE
sdev ORIGBAL (PROPTYPE in 'SF')
```

### Syntax

```
sdev NumField (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field |  | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Standard deviation
