# daysminusbusinessbond<span style="float:right;font-size:14pt;"> - Date</span>

Subtract business days using the US Bond Market calendar.

### Description

Subtract business days from a date using the US Bond market calendar.

Subtracting 0 days always returns the original date.

Invalid dates always return 0.

Dates that fall on weekends or holidays will return the previous business day when subtracting 1.

### Examples
```
daysminusbusinessbond DATE_FIELD 5
daysminusbusinessbond DATE_FIELD DAYS_COUNT
daysminusbusinessbond 20200219 2
```

### Syntax

```
daysminusbusinessbond Date DayCount
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date | Date | Field, Constant |  | No | 
DayCount | Integer | Field, Constant | Day count Integer | No | 

### Result
Type: Date

Previous Nth business day.

### See Also
 - <a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/KB/enhancements/Business-days-functions-using-the-US-Federal-Holiday-Calendar">Business day functions</a>
 - <a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/KB/data-management/US-Holiday-Observation-Calendars">U.S. Holiday Calendar Descriptions</a>
 - <a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/KB/how-to/Business-days-difference-between-two-dates">Difference between two business days</a>
