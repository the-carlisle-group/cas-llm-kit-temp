# trim<span style="float:right;font-size:14pt;"> - Text</span>

Delete extraneous blanks from a character field.

### Description

Remove extraneous blanks from a text field, including leading and trailing spaces. Calculated fields may still contain trailing spaces because columns are padded to the width of the longest row in the field.

### Examples
```
trim ' Paul  Smith '
```

### Syntax

```
trim TextField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | TextField | No | 

### Result
Type: Text
