# GrandTotal
Specifies whether the final grand total row is included in the result table. Default is to show the value

### Syntax
`MultilevelPooling.GrandTotal ← include`

### Arguments
include - Boolean

>Value|Description
>--|--
>0|False
>1|True

### Result
N/A

### Example

```
mlp ← MultilevelPooling.New ''
mlp.GrandTotal ← Boolean.New 1
```
