# formatdate2<span style="float:right;font-size:14pt;"> - Date</span>

Format a date by specification. Result is text and invalid dates return blank.

### Description

#### Standard Format Examples
Format|Description|Example
 -- |  -- |  --
'd'|Short date pattern|20090615 -> 6/15/2009
'D'|Long date pattern|20090615 -> Monday, June 15, 2009
'M', 'm'|Month/day pattern|20090615 -> June 15
'Y', 'y'|Year/month pattern|20090615 -> June 2009
'MM\/dd\/yyyy'|Custom: month/day/year with literal slashes|20090615 -> 06/15/2009
'yyyy-MM-dd'|Custom: ISO 8601 format|20090615 -> 2009-06-15
'MMMM dd, yyyy'|Custom: long month, day, year|20090615 -> June 15, 2009
'MMM dd'|Custom: short month, day|20090615 -> Jun 15
'dddd'|Custom: full day of week|20090615 -> Monday
'ddd'|Custom: short day of week|20090615 -> Mon
'MMMM'|Custom: full month name|20090615 -> June
'MMM'|Custom: short month name|20090615 -> Jun
'yyyy'|Custom: four-digit year|20090615 -> 2009
'yy'|Custom: two-digit year|20090615 -> 09

The '/' character in format strings is a date separator placeholder that uses the system's culture-specific separator (often '-'). To force a literal '/' character, escape it with a backslash: MM\/dd\/yyyy

Backslash characters must be escaped by doubling the character (e.g., \ for a literal backslash).

CAS does not support timestamp values. Any format string that includes a timestamp will return 12:00:00.

Note: Uppercase 'M' represents month, while lowercase 'm' represents minute. Since CAS dates do not contain time information, lowercase 'm' will always return 00.

The function uses the .NET date format specification. See learn.microsoft.com/en-us/dotnet/standard/base-types/standard-date-and-time-format-strings

### Examples
```
'd' formatdate2 MTDATE
'M\/d\/y' formatdate2 NPDATE mminus 1
```

### Syntax

```
'DateFmt' formatdate2 DateField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateFmt | Text | Constant | See description | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant | yyyymmdd | No | 

### Result
Type: Text, Numeric

Formatted dates
