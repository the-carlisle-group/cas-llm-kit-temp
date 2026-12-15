# rec<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Applies a summary function to each record in the group.

### Description

For better performance with total, max, or min functions, use rectotal, recmax, or recmin.

This produces a result for every record that is part of the grouping.

### Examples
```
(ISSNAM rec mode) MOODID (PORT in 'D1') 
```

### Syntax

```
(LeftArg) ((GroupField rec SumFn)) RightArg
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LeftArg | Text, Boolean, Numeric, Date | Field, Constant | Left argument to function | Yes | 
GroupField | Text | Field | Grouping Field | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SumFn | Function | FunctionName | Any summary function | No | 
SumFn | Text, Boolean, Numeric, Date | Field, Constant | Right argument(s) to SumFn | No | 

### Result
Type: Text, Boolean, Numeric, Date

Result of summary function for each group.
