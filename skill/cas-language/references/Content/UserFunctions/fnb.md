# fnb<span style="float:right;font-size:14pt;"> - Text</span>

First non-blank item from a list of fields.

### Examples
```
fnb LOANID ALTLOANID
fnb NAME1 NAME2 NAME3 NAME4
fnb ' ' ' ' 'A'
```

### Syntax

```
fnb TextFld1 TextFld2 (TextFld3) ]
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextFld1 | Text | Field | First text field | No | 
TextFld2 | Text | Field, Constant | Second text field | No | 
TextFld3 | Text | Field, Constant | Optional third text field | Yes | 

### Result
Type: Text
