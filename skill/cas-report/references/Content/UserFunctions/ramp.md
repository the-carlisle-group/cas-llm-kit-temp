# ramp<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Ramp from starting point to ending point.

### Examples
```
ramp .2 5 1
12 ramp .2 5 1 2 1 4 .1
```

### Syntax

```
(Term) ramp Start (StepN|StepN|StepN) EndN
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Term | Numeric | Field, Constant |  | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Start | Numeric | Constant | Starting Point | No | 
StepN | Numeric | Constant | Number of Steps to next end point | No | 
EndM | Numeric | Constant | End Point (and start for Next Ramp | No | 

### Result
Type: Numeric

Length= Term or number of steps
