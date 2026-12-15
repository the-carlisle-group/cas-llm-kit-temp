# tbilleq<span style="float:right;font-size:14pt;"> - Financial</span>

Return Bond-Equivalent yield on a treasury bill

### Examples
```
tbilleq 19990331 19990601 9.14 
```

### Syntax

```
tbillyield SettlementDate MaturityDate Price
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SettlementDate | Date | Field, Constant | T-Bill Settlement Date | No | 
MaturityDate | Date | Field, Constant | T-Bill Maturity Date | No | 
Discount | Text | Field, Constant | T-Bill Discount per $100 Face Value | No | 

### Result
Type: Numeric

Bond Equivalent Yield
