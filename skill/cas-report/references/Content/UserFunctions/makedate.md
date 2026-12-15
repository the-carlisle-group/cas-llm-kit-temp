# makedate<span style="float:right;font-size:14pt;"> - Date</span>

Convert a text or numeric field to a date field using a specified date format. Any character except '1234567890' may be used as a delimiter. If a date format is not specified, CAS will make an intelligent guess.

### Description

Converting from 'serial' requires the input to be numeric Integers.

### Examples
```
makedate FIELD
'serial' makedate FIELD
'serial' makedate floor makenum FIELD
'MMYYYY' makedate FIELD
'[YY]YYDDD' makedate FIELD
'DD-JAN-YY' makedate FIELD
'YYMMDD' makedate FIELD
'M/D/Y' makedate FIELD
'Y-M' makedate FIELD
```

### Syntax

```
(DateFormat) makedate Field
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateFormat | Date | Constant | Any permutation of &#39;[YY]YY&#39; &#39;MM&#39; &#39;[DD]&#39; with or with out delimiters. | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Text | Field, Constant |  | No | 

### Result
Type: Date
