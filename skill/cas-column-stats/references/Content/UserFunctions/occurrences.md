# occurrences<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Number of times a particular item occurs in a field

### Examples
```
occurrences '10001'
(occurrences LOANID) ge 5 
```

### Syntax

```
occurrences InputField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
InputField | Numeric, Text, Boolean, Date | Field |  | No | 

### Result
Type: Numeric

Number of times each item occurs in the database
