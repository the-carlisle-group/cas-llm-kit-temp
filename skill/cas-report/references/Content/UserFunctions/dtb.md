# dtb<span style="float:right;font-size:14pt;"> - Text</span>

Delete trailing blanks from a character field. Note: this function essentially minimizes the width of a character field.

### Description

Delete trailing blanks from a character field. Note: this function essentially minimizes the width of a character field.

### Examples
```
dtb Name
dtb PROPTYPE
dtb 'Steve'
```

### Syntax

```
dtb TextField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant |  | No | 

### Result
Type: Text

Text data without trailing blanks.
