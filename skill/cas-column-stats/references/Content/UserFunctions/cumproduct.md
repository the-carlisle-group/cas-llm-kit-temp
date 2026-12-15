# cumproduct<span style="float:right;font-size:14pt;"> - Sequential</span>

Calculate cumulative product, ignoring leading zeros.

### Examples
```
cumproduct .9 .8 .5
cumproduct 0 3 4 0 2 
```

### Syntax

```
cumproduct TimeSeries
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TimeSeries | Numeric | Field | Time-series field. | No | 

### Result
Type: Numeric

Product of this and all prior records
