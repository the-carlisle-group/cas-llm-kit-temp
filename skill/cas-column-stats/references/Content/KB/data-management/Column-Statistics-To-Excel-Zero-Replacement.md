
# Column Statistics to Excel zero replacement
CAS reports to HTML and PDF always supported format strings that replace zero values with custom text. Starting with CAS 7.0.350, the 'B' and 'O0' format string qualifiers will work the same way with output generated to Excel. This will only change the display format of the value, the cell value is still zero.

### Display zero as blank
The quickest way to display display '0' as a blank is to use the uppercase 'B' in the beginning of the format string.

```
Commas-separated floating point with 16 overall characters, including a period and three decimal places.

BCF16.3
```

### Display zero as blank or other text

```
Seven characters with a decimal and dot and three decimal places. Zeroes will be replaced with N/A.

O0<N/A>F7.3

Seven characters with a decimal and dot and three decimal places. Zeroes will be replaced with a zero length string.

O0<>F7.3
```

*The format string width must be large enough to accommodate all possible resulting characters*

### Examples
![](../../images/col-stats-with-zero-replace-formats.png)

![](../../images/col-stats-with-zero-replace-formats-excel-output.png)
