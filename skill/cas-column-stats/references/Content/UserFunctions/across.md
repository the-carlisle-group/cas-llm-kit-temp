# across<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Apply a summary function across rows.

### Examples
```
total across FIELD1 FIELD2 FIELD3
sdev across FIELD1 FIELD2 FIELD3
```

### Syntax

```
SumFn across FIELD1 FIELD2
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SumFn | Function | FunctionName | Any summary function. | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
FIELD1 | Text, Numeric, Boolean, Date | Field, Constant | Data Field | No | 
FIELD2 | Text, Numeric, Boolean, Date | Field, Constant | Data Field | No | 

### Result
Type: Numeric

Summary of the input fields.
