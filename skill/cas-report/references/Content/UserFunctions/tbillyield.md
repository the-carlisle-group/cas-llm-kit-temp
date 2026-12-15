# tbillyield<span style="float:right;font-size:14pt;"> - Financial</span>

Compute yield on a treasury bill

### Examples
```
tbillyield 20061115 20070223 97.569
```

### Syntax

```
tbillyield SettlementDate MaturityDate Price
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SettlementDate | Date | Field | T-Bill Settlement Date | No | 
MaturityDate | Date | Field | T-Bill Maturity Date | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ResultColumn | Text | Field | Result Column | No | 

### Result
Type: Numeric

Bond Equivalent Yield
