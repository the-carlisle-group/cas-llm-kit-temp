# okstate<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Check for valid 2-character postal codes.

### Examples
```
okstate 'PA'
okstate 'XY' 
okstate STATE
```

### Syntax

```
okstate StateField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
StateField | Text | Field, Constant | State field | No | 

### Result
Type: Boolean

 1=State abbr valid 0=State abbr not valid
