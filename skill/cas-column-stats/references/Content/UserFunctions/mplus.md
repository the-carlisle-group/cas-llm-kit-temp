# mplus<span style="float:right;font-size:14pt;"> - Date</span>

Add a specified number of months to a date. If Date1 is not a legal date, the result is 0.

### Examples
```
ORIDATE mplus ORIGTERM
MTDATE mplus 60
```

### Syntax

```
Date1 mplus Term
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date1 | Date | Field, Constant | Original Date | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Term | Numeric | Field, Constant | Number of months | No | 

### Result
Type: Date

Date n months from the original date.
