# TakeRows

Z is a RecordSet containing the first Y rows of X if Y is positive, or the last Y rows of X if Y is negative.

Y must be an integer.

### Syntax
`RecordSet.TakeRows count`

### Argument
count - Numeric

> Number of rows to take from beginning or end.

### Result
RecordSet

### Example

```
Z ← X.TakeRows Y
```
