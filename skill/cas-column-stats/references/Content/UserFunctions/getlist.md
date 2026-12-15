# getlist<span style="float:right;font-size:14pt;"> - Text</span>

Extract values from a Data Table column and return as a delimited text string.

### Description

Extract values from a Data Table column and return as a delimited text string

Optional third argument allows specifying a custom delimiter character

Data list names are case sensitive

Column names lookup is case insensitive

If a column is defined in the Data Table more than once, the first instance is always returned

Numeric columns are returned as-is without delimiter processing. When viewing in the Expression Builder, numeric values will be shown as a numeric column. Rows will be padded with zeros. It's important to note that this display is for testing only and may not represent the exact values. Current use cases for numeric columns are limited but are supported for future functionality.

### Examples
```
getlist 'StateList' 'STATE'
getlist 'CityList' 'CITY' '|'
LOANID in getlist 'IDList' 'IDNUM'
```

### Syntax

```
getlist ListName ColumnName [Delimiter]
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ListName | Text | Constant | Name of Data Table | No | 
ColumnName | Text | Constant | Name of column in Data Table | No | 
Delimiter | Text | Constant | Delimiter character (single character) | Yes | ,

### Result
Type: Text, Numeric

Delimited text string of column values
