# replacestring<span style="float:right;font-size:14pt;"> - Text</span>

Find and replace a character string in a text field.

### Description

NOTE: Strings need not be the same length unless the replacement characters are a field.

### Examples
```
replacestring DELQ '111' '369'  
replacestring DELQ '111' '23'  
replacestring DELQ '999' '2345' 
replacestring FIELD '999' TEXTFIELD 
```

### Syntax

```
replacestring FieldName SearchForString ReplaceWith
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
FieldName | Text | Field, Constant | Raw data | No | 
SearchForString | Text | Field, Constant | Characters to be replaced | No | 
ReplaceWith | Text | Field, Constant | Characters to replace them with | No | 

### Result
Type: Text

Modified data
