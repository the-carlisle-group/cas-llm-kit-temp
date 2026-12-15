# ddiffbus<span style="float:right;font-size:14pt;"> - Date</span>

Business days difference between two dates.

### Description

Function counts the 1st and not last date.

Holidays
 --
New Years Day
MLK
Presidents Day
Good Friday
Memorial Day
4th of July
Labor Day
Thanksgiving
Christmas

### Examples
```
20080216 ddiffbus 20080209 
20080224 ddiffbus 20080217
20080101 ddiffbus 20070101
```

### Syntax

```
Date2 ddiffbus Date1
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date2 | Date | Field, Constant | Ending date | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date1 | Date | Field, Constant | Starting date | No | 

### Result
Type: Numeric

Business Days from Date1 to Date2
