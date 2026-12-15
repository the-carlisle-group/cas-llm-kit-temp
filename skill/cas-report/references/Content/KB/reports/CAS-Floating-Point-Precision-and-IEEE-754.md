# CAS Floating Point Precision and IEEE 754

CAS adheres to the IEEE (Institute of Electrical and Electronics Engineers) 754 technical standards for machine based floating point arithmetic. This standard is used universally by most machine based tools, including Excel. This standard makes it much faster for machines to solve large problems with floating point numbers, and because of that, there are a few cases where numbers cannot be tied out to a very long decimal place.

## Working with Floating Point Numbers

If you are using CAS to tie out to a number with several decimals, and showing a difference, it might be advisable to convert the number to an integer, run the calculation, then convert it back.

## Example Workaround

An example of this, where you have 4 decimal places for a computed balance, could be to use the following workaround:

```
(total (1000 times CURBAL)) div 1000
```

Multiplying computes the total on the integer, not the floating point value, and then dividing converts it back to the proper place.

**Keywords:** rounding, formatting, tying out, accuracy, decimal, floating point
