# previous<span style="float:right;font-size:14pt;"> - Sequential</span>

Get the previous (nth) ordered item. If ordering is not specified, get from the previous physical record. If first item in group, result is 0 or blank.

### Examples
```
previous LOANBAL DATE LOANID
2 previous LOANBAL DATE LOANID (PROPTYPE in 'SF')
(ASOFDATE mdiff ORIGDATE)previous CURBAL DATE LOANID
```

### Syntax

```
(StepSize) previous InField (Order) (Group) (SelectStatement)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
StepSize | Numeric | Field, Constant | Step Size | Yes | 1

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
InField | Numeric | Field | Time series Field | No | 
Order | Date | Field | Sort Field | Yes | 
Group | Text | Field | Grouping Field | Yes | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Input field shifted by n
