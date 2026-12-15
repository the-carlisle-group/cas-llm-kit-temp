# Or
Determined if either value is true.

### Syntax
`Boolean.Or bool`

### Argument
bool - Boolean

### Result 
Boolean

X|Y|Result|Description
--|--|--|--
0|0|0|False
0|1|1|True
1|0|1|True
1|1|1|True


### Example

```
B ← Boolean.New 1 
C ← Boolean.New 1
D ← B.Or C
```
