# formatdate<span style="float:right;font-size:14pt;"> - Date</span>

Format a date as a character field, with the exception of converting to serial. Serial result will be numeric.

### Description

This function may used to calculate a temporary fields for a data list reports.

Result is always a field. Use the 'any' function to force a summary result.

### Examples
```
1 formatdate MTDATE
9 formatdate NPDATE mminus 1
any 9 formatdate NPDATE mminus 1
```

### Syntax

```
'DateFmt' formatdate DateField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
FormatType | Numeric | Constant | See help below... | No | 

#### FormatType
Input|Result
 -- |  --
1|3/4
2|3/4/95
3|3/95
4|4-Mar
5|4-Mar-95
6|04-Mar-95
7|Mar-95
8|March-95
9|March 4, 1995
10|03/04/1995
11|03/04/95
12|March 1995
13|1995 March
14|04/03/1995
15|04/03/95
16|1995/03/04
17|95/03
18|04-Mar-1995
19|serial
20|1995-03

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant | yyyymmdd | No | 

### Result
Type: Text, Numeric

Formatted dates
