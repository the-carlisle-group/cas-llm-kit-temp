# makebusinessdayfederal<span style="float:right;font-size:14pt;"> - Date</span>

Return the current or first US federal business day.

### Description

Return the current or first US federal business day.

Optional left argument specifies if the next (default) or previous business day should be returned.

If the current date is already a business day, nothing changes.

### Examples
```
makebusinessdayfederal 20211225
0 makebusinessdayfederal 20211225
makebusinessdayfederal 20210601
```

### Syntax

```
{NextOrPrev} makebusinessdayfederal Date
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NextOrPrev | Boolean | Field, Constant | 1=next business day (default), 0=previous business day | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date | Date | Field, Constant |  | No | 

### Result
Type: Date

US Federal business day.

### See Also
 - <a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/KB/enhancements/Business-days-functions-using-the-US-Federal-Holiday-Calendar">Business day functions</a>
 - <a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/KB/data-management/US-Holiday-Observation-Calendars">U.S. Holiday Calendar Descriptions</a>
 - <a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/KB/how-to/Business-days-difference-between-two-dates">Difference between two business days</a>
