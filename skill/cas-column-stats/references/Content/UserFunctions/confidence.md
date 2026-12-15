# confidence<span style="float:right;font-size:14pt;"> - Summary</span>

Confidence interval for a population mean.

### Examples
```
confidence RATE (STATE in 'VA') 
confidence 2.5 50 
```

### Syntax

```
(Alpha) confidence NumField (SelectionStatement)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Alpha | Numeric | Constant | Confidence Level | Yes | 0.05

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field, Constant | Sample data or standard deviation | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Standard deviation
