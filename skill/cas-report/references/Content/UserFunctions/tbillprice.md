# tbillprice<span style="float:right;font-size:14pt;"> - Financial</span>

Compute yield on a treasury bill

### Examples
```
tbillyield 20061115 20070223 97.569 
```

### Syntax

```
tbillprice SettlementDate MaturityDate Price
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SettlementDate | Date | Field, Constant | T-Bill Settlement Date | No | 
MaturityDate | Date | Field, Constant | T-Bill Maturity Date | No | 
Price | Numeric | Field, Constant | T-Bill Discount per $100 Face Value | No | 

### Result
Type: Numeric
