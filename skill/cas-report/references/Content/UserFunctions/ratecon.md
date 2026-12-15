# ratecon<span style="float:right;font-size:14pt;"> - Financial</span>

Convert rate to bond equivalent yield, mortgage yield, or effective annual yield.

### Description

Note: All inputs and outputs are ANNUAL QUOTATIONS

### Examples
```
ratecon MORTYIELD 12 2 
 ratecon BEY 2 12 
```

### Syntax

```
ratecon GivenYield GivenFrequency DesiredFrequency
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
GivenYield | Numeric | Field | Input yield | No | 
GivenFrequency | Numeric | Constant | Yearly Frequency of input  (0=continuous), Non-negative Integer | No | 
Desired Frequency | Numeric | Constant | Yearly Frequency of output  (0=continuous), Non-negative Integer | No | 

### Result
Type: Numeric

Output yield
