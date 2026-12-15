# User user function: range
Function range is used to create a low-high value summary of a numeric field. The text result is useful in the CAS Report item summary statistics.

```
  Syntax: range CURBAL 'P<$>CF16.2'
  Result: $5,542.11 to $2,139,346.24
```

Previously a combination of fmt, deb and cat functions were needed for the same calculation.

```
 deb ('P<$>CF16.2' fmt low CURBAL ) cat ' - ' cat ( 'P<$>CF16.2' fmt high  CURBAL )
```


### CAS Report Example

![](../../images/kb-user-function-range-syntax.png)

![](../../images/kb-user-function-range-example.png)
