# crossvalue<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Get value from another record.

### Examples
```
crossvalue CROSSEDNUM LOANID ORIGBAL
```

### Syntax

```
crossvalue Key_1 Key_2 Value (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Key_1 | Text, Numeric, Date | Field | Field containing key | No | 
Key_2 | Text, Numeric, Date | Field | Field containing key | No | 
Value | Text, Numeric, Date | Field | Field to put into result | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Text, Numeric, Date

Same type as input value
