# TakeColumns

Z is a RecordSet containing the first Y columns of X if Y is positive, or the last Y columns of X if Y is negative.

Y must be an integer.

### Syntax
`RecordSet.TakeColumns count`

### Argument
count - Numeric

> Number of columns to take from beginning or end.

### Result
RecordSet

### Example

```
Z ← X.TakeColumns Y
```
