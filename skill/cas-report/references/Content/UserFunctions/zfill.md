# zfill<span style="float:right;font-size:14pt;"> - Text</span>

Zero fill text fields by replacing all blanks with 0's.

### Description

Usually used in conjunction with 'rjust' and 'take' to make loan numbers match in two separate files.

### Examples
```
zfill LOANID
zfill '   1234567'
```

### Syntax

```
zfill TextField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant |  | No | 

### Result
Type: Text

Data with zeros replacing blanks.
