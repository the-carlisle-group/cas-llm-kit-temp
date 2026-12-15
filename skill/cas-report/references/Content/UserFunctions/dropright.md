# dropright<span style="float:right;font-size:14pt;"> - Text</span>

Drop characters from the end of a field. Trailing blanks will be omitted.

### Examples
```
3 dropright 'ABCDE'  
(-2) dropright 'ABCDE' 
5 dropright ZIPPLUS  
```

### Syntax

```
NumChar dropright TextField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumChar | Numeric | Field, Constant | Number of characters to drop | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Field or constant to drop characters from. | No | 

### Result
Type: Text
