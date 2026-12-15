# drop<span style="float:right;font-size:14pt;"> - Text</span>

Drop characters from the beginning (or end) of a field.

### Examples
```
3 drop 'ABCDE'
(-2) drop 'ABCDE'
4 drop LOANID
10 drop NAME
```

### Syntax

```
NumChar drop Field1
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumChar | Numeric | Field, Constant | Number of characters to drop; if negative, drop from end of field | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field1 | Text | Field, Constant | Text field to drop characters from | No | 

### Result
Type: Text

Dropped characters from beginning or end of field
