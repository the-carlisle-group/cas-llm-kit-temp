# takeright<span style="float:right;font-size:14pt;"> - Text</span>

Take characters from end of a field. Trailing and leading blanks will be omitted.

### Examples
```
3 takeright 'ABCDE'  
3 takeright 'ABCDE  '  
(-2) takeright 'ABCDE' 
5 takeright ZIPPLUS 
```

### Syntax

```
NumChar takeright TextField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumChar | Numeric | Field, Constant | Number of characters to take | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Field or constant to take characters from. | No | 

### Result
Type: Text
