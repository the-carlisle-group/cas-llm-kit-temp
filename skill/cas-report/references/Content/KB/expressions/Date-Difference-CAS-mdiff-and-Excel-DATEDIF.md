# Date Difference - CAS mdiff and Excel DATEDIF

If you try to tie out Excel's DATEDIF function to CAS's mdiff function, you won't always tie out. This is especially true if you work with non first-of-month dates.

## The Difference

DATEDIF in Excel looks at the days value to calculate months difference, whereas mdiff in CAS only looks at the Months value.

## Solution

To tie out to Excel's DATEDIF function, use the following expression in CAS, where DATE1 is the later date and DATE2 is the earlier date:

```
if ((day DATE1) lt (day DATE2))(0 max (DATE1 mdiff DATE2) minus 1)(0 max DATE1 mdiff DATE2)
```

This expression accounts for the day value when calculating the month difference, making it compatible with Excel's DATEDIF function.

**Keywords:** EXCEL, DATES, DATEDIF, MDIFF, months, difference
