# dropleft<span style="float:right;font-size:14pt;"> - Text</span>

Drop characters from the beginning of a field. Leading blanks will be omitted.

### Examples
```
3 dropleft 'ABCDE'  
(-2) dropleft 'ABCDE' 
5 dropleft ZIPPLUS  
```

### Syntax

```
NumChar dropleft TextField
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
