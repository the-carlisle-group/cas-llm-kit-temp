# grand<span style="float:right;font-size:14pt;"> - Summary</span>

Calculate the overall summary of all records. For use in frequency/tables reports. All grouping statements are ignored.

### Examples
```
grand 'total CURBAL'
grand 'avg CURBAL (STATE in ''VA'')'
```

### Syntax

```
(SelectionStatement) grand 'SummaryExpr'
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SelectionStatement | Boolean | Constant | Use global selection criteria? | Yes | 0

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SummaryExpr | Text | Field, Constant | Any summary expression, must be text. | No | 

### Result
Type: Numeric

Summarized value of all field data
