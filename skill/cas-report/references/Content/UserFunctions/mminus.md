# mminus<span style="float:right;font-size:14pt;"> - Date</span>

Subtract months from a date. If DATE1 = 0, the result is 0.

### Examples
```
MTDATE mminus ORIGTERM
MTDATE mminus 60
```

### Syntax

```
Date1 mminus Term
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

Date n months before original date
