# element<span style="float:right;font-size:14pt;"> - Text</span>

Check for existence of character(s) in a text string. Return 1 if true.

### Examples
```
PAYHIST element '345'
```

### Syntax

```
TextField element 'TextStr'
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Field to search | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextStr | Text | Field, Constant | Search phrase | No | 

### Result
Type: Boolean

 1=Contains character, 0=Does not contain character
