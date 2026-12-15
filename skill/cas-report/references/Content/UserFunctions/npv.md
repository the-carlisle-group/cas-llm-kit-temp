# npv<span style="float:right;font-size:14pt;"> - Financial</span>

Compute the present value for varying monthly cash flows.

### Examples
```
6.25 npv 150 90 100 200
 RATE npv PRIN1 PRIN2 PRIN3 PRIN4 PRIN5  
 RATE npv PRIN1:5 
```

### Syntax

```
Rate npv CashFlow1 CashFlow2 CashFlowN)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Rate | Numeric | Field, Constant | Annual Interest Rate | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CashFlow1 | Numeric | Field, Constant | Cash Flow in Month 1 | Yes | 
CashFlow2 | Numeric | Field, Constant | Cash Flow in Month 2 | Yes | 
CashFlowN | Numeric | Field, Constant | CashFlow_m:CashFlow_n; ,n representing months m to n, m | No | 

### Result
Type: Numeric

Net present value of cash flows.
