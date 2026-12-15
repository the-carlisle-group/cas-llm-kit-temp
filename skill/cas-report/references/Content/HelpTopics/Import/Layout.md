
## Layout

The Layout tab instructs CAS how to import and map incoming fields to CAS field names and types. The layout can be automatically populated or refreshed from the source file by selecting **Get Layout** or **Refresh Layout** from the Tools menu.

![](../../../images/import-layout-tools-menu.png)

![](../../../images/import-layout-tab.png)

The layout is a 9-column table where each row describes one incoming field. The columns are:

  - **First Data Row** - The first row of the source file that contains data. This is informational only.
  - **Incoming Name** - The field name read from the source, corrected to a valid CAS format. If the source has no header, names default to `FIELD_1`, `FIELD_2`, ...; blank header cells default to `BLANK001`, `BLANK002`, ...
  - **Incoming Type** - The incoming data type, determined by examining the first row of data.
  - **CAS Name** - The CAS field name the incoming field is mapped to, either matched from the Data Reference or defaulted.
  - **CAS Type** - The CAS data type that the incoming data will be converted to.
  - **Starting Position** - The character start position of the field. Used for fixed-width flat ASCII file imports.
  - **Width** - The field width in characters. Used for fixed-width flat ASCII file imports.
  - **Date Format** - The date conversion format. Use `Serial` for Excel date types.
  - **Scale Factor** - The number of decimal places to shift. A negative value shifts the decimal point left; a positive value shifts it right.

In general, you will want to modify the **CAS Name** column to reflect your internal naming conventions as defined in the Data Reference. From the Tools menu, CAS can automatically reset the **CAS Type** column based on the names in the reference.

> **Note:** Excel stores dates as integer Serial numbers (1 = January 1, 1900). Date-time values are stored as floating-point numbers where the integer part is the date and the fractional part represents the time of day; the time portion is discarded on import. Values that are not valid integers or date-time floats import as `0` (invalid date).
