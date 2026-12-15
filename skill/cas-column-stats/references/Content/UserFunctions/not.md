# not<span style="float:right;font-size:14pt;"> - Relational</span>

Reverse the values of a selection statement.

### Examples
```
not STATE in 'NY,NJ,CT'
```

### Syntax

```
not SelectionStatement
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Boolean

1 if SelExpr=0; 0 if SelExpr=1.
