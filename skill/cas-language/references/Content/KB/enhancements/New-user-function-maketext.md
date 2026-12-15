# New user function: maketext

Function maketext converts a numeric field to text with an optional format string left argument.

### Example

```
rjust deb 'P<$>F16.2' maketext CURBAL
```

##### Result

Result | CURBAL
-- | --
$66300.00|66300
$64411.09|64411.090000000004
$53833.40|53833.4
$76419.13|76419.13
$76573.99|76573.99
$36294.07|36294.07
$34968.06|34968.06
