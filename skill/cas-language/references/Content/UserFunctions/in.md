# in<span style="float:right;font-size:14pt;"> - Relational</span>

Test if a value exactly matches any item in a list. Case-sensitive.

### Description

Tests if a field value exactly matches any item in a list. Text lists are comma-separated ('NY,CT,NJ'). Text matching is case-sensitive and exact; for case-insensitive exact matching, use 'uppercase' or 'lowercase' to standardize both the field and list values.

### Examples
```
STATE in 'NY,CT,NJ'
LOANID in '1000032'
ORIGTERM in 180 460
(lowercase STATE) in 'ny,ct,nj'
not PROPTYPE in 'C,CLR,CHR,PUD,DPUD'
```

### Syntax

```
LeftInput in RightInput
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LeftInput | Numeric, Text, Date | Field | Field to check | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
RightInput | Numeric, Text, Date | Field, Constant | List of values to check against: text separated by commas, or Numeric/Date values separated by spaces | No | 

### Result
Type: Boolean

1=Value found in list (exact match), 0=value not found.
