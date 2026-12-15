# takeleft<span style="float:right;font-size:14pt;"> - Text</span>

Take characters from beginning of a field. Leading and trailing blanks will be omitted.

### Examples
```
3 takeleft 'ABCDE'  
(-2) takeleft 'ABCDE' 
5 takeleft ZIPPLUS  
```

### Syntax

```
NumChar takeleft TextField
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
