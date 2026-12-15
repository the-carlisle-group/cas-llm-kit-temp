# AddExpression
The AddExpression method adds an expression to the column statistics layout. 

### Syntax
`ColStat.AddExpression description format expression [sort]`

### Arguments
description - CharString

format - CharString

expression - CharString

[sort] - Numeric

### Example

```
c ← ColStat.New ''
c.AddExpression 'Number of Loans' 'CI10' 'count LOANID' 1
```
