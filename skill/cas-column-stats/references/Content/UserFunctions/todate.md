# todate<span style="float:right;font-size:14pt;"> - Date</span>

Convert text or numeric data to dates.

### Description

The todate function converts text or numeric columns to dates using one or more format strings. Each format is applied in succession and the first valid date that results is returned. Date formats may be fixed, variable, or Excel serial numbers.

Fixed formats have fixed positions for the date elements year, month and day. A fixed format string may contain the elements YYYY, YY, MM, MMM and DD. The year element is required. The month and day elements are optional, and default to 1. If a day element is provided the month element must be provided as well. Fixed formats may be delimited or undelimited. Undelimited formats may be used on character or numeric columns. All characters other than Y, M, and D in the format are simply placeholders.

Variable formats may include Y, M, and D in any order, to specify the relative positions of the date elements. Variable formatted dates must be delimited; there must be at least one non-alphanumeric character between each date element.

Use the Excel format to convert Microsoft Excel serial numbers to dates. Multiple formats can be provided separated by commas. For performance, list formats in order of most common occurrence. Example: 'MDY,YYYYMMDD,Excel' todate FIELD

### Examples
```
Y/M/D todate FIELD
'MDY' todate 'January 31 2012,July 4 2020'
'Excel' todate '35000,40000'
'MDY,YYYYMMDD,Excel' todate '7/24/64,19891231,35000'
```

### Syntax

```
DateFormat todate Field
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateFormat | Text | Constant | One or more date format strings separated by commas. Fixed formats use YYYY, YY, MM, MMM, DD. Variable formats use Y, M, D. Use &#39;Excel&#39; for serial numbers. | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Text, Numeric | Field, Constant |  | No | 

### Result
Type: Date

### See Also
 - <a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/KB/misc/Converting-text-and-numbers-to-dates-with-todate">See the full todate article for detailed examples and migration guide from makedate.</a>
