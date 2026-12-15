# lname<span style="float:right;font-size:14pt;"> - Text</span>

Extract the last name from a field that has the first name first and the last name last. Suffixes (JR, SR, II, III, IV, MD) are stripped out.

### Examples
```
lname BORROWER
lname 'Steve Smith'
```

### Syntax

```
fname TextField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant |  | No | 

### Result
Type: Text

Field containing only last names
