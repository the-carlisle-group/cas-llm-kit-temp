# irrcf<span style="float:right;font-size:14pt;"> - Financial</span>

Calculate the internal rate of return of a series of cashflows. The first cashflow is typically negative as it represents the initial cost. The left argument defaults to 12, which indicates monthly cashflows. For annual cashflows, use 1.

### Examples
```
1 irrcf (-10) 11
irrcf (-300) 50 50 50 50 50 50 25 25
```

### Syntax

```
(Freq|Guess) irrcf Flows
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Freq | Numeric | Field, Constant | Frequency | Yes | 12
Guess | Numeric | Field, Constant | Guess (in percent) | Yes | 10

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Flows | Numeric | Field | Cash Flow | No | 

### Result
Type: Numeric

Rate of return; -999999999 if no solution
