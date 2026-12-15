# isfha<span style="float:right;font-size:14pt;"> - Financial</span>

Determine whether a loan falls within the 2026 or 2027 FHA limits.

### Examples
```
isfha BALANCE ZIPCODE UNITS
```

### Syntax

```
(OrigDate) isfha Balance ZipCode Units
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
OrigDate | Date | Field, Constant | Date  (Default is today.) | Yes | today

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Balance | Numeric | Field, Constant | Balance of Loan | No | 
ZipCode | Text | Field, Constant | Valid U.S. ZIP code. | No | 
Units | Numeric | Field, Constant | Number of Units | No | 

### Result
Type: Text

BL if the balance is within the FHA limit, EL if it exceeds the limit, or ERROR: followed by one or more error codes.
