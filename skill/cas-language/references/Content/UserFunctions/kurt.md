# kurt<span style="float:right;font-size:14pt;"> - Statistical, Summary</span>

Kurtosis of a sample distribution.

### Examples
```
kurt RATE
kurt ORIGBAL (PROPTYPE in 'SF')
kurt 3 4 5 2 3 4 5 6 4 7
```

### Syntax

```
kurt NumField (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field |  | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Standard deviation
