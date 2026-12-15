# ddiff<span style="float:right;font-size:14pt;"> - Date</span>

Actual days difference between two dates.

### Description

Actual days difference between two dates.

### Examples
```
CLOSEDATE ddiff PTDATE
PTDATE ddiff 19970701
19970101 ddiff MTDATE
```

### Syntax

```
Date2 ddiff Date1
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date2 | Date | Field, Constant | Ending Date | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date1 | Date | Field, Constant | Start Date | No | 

### Result
Type: Numeric

Days difference between two dates
