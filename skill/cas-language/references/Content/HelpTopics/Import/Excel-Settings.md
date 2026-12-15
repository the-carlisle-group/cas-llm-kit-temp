
## Excel Settings

The Excel Settings tab is used when import **Type** (set on the General tab) is **Excel** or **Excel Native**. It controls which worksheet and cell range CAS reads, how the header row is interpreted, and (for protected workbooks) the file password.

![](../../../images/import-excel-settings-tab.png)

### Select Sheet

- **Active**
  - Import from the workbook's active sheet (the sheet that was selected when the file was last saved).

- **Other**
  - Import from a specific worksheet chosen from the drop-down list. Use this when the workbook contains more than one sheet.

- **Get Sheet Names**
  - Reads the workbook and populates the **Other** drop-down with the list of worksheet names in the file. Click this before selecting a sheet from the list.

### Details

- **Used Range**
  - Displays the address of the populated cell block that CAS will read (for example, `A1:E20`).

- **Get Used Range**
  - Inspects the selected sheet and fills in the **Used Range** with the rectangular block of cells that actually contain data.

- **Get Range List**
  - Reads the workbook's defined (named) ranges and makes them available in the **Range** drop-down under Options. Use this when you want to import a specific named range rather than the whole used range.

### Password

- **Password**
  - The password used to open a protected workbook. Leave blank for unprotected files.

  **Note:** The **Excel Native** import type does not support password-encrypted workbooks. To import a password-protected file, use the **Excel** import type.

### Options

- **Field names on 1st row**
  - When checked, CAS treats the first row of the range as column headers and uses those values as the incoming field names. When unchecked, CAS generates generic field names (`FIELD_1`, `FIELD_2`, ...) and treats every row as data.
  - **Note:** When this option is unchecked, the **Excel** and **Excel Native** import types detect column data types from different rows. **Excel** always uses the second row of the used range to determine cell types, while **Excel Native** uses the true first row. If the first and second rows differ in type, the detected field types may differ between the two import types.

- **Start Line**
  - Import data beginning at the specified row number. Use this to skip title or banner rows that appear above the header. The default is row 1. **Start Line** and **Range** are mutually exclusive.

- **Range**
  - Import only the cells in the selected defined (named) range. Choose a range from the drop-down, which is populated by **Get Range List**. **Range** and **Start Line** are mutually exclusive.

### Excel vs. Excel Native

CAS provides two Excel import types, both driven by the settings on this tab:

- **Excel**
  - Reads the workbook through Microsoft Excel automation. Microsoft Excel must be installed on the machine running CAS. This type supports password-protected workbooks and the full range of Excel-readable formats.

- **Excel Native**
  - Reads `.xlsx` workbooks directly, without requiring Microsoft Excel to be installed. It is typically much faster, especially for large files, and is the recommended type for large `.xlsx` imports. It does not support password-encrypted workbooks. **Excel Native** only supports the `.xlsx` format; `.xls` and `.xlsm` files must be imported using the **Excel** import type.

Both types honor the same sheet selection, used range, named range, and header / start-line options described above, so a template can generally be switched between **Excel** and **Excel Native** without re-entering these settings. Behavioral differences are limited to the underlying reader: **Excel** depends on the installed Excel application, while **Excel Native** uses the built-in `.xlsx` reader.

**Header field name normalization:** When a header cell contains a number, the two import types may produce different field names for that column. Each reader converts numeric values to text differently, and a value with many decimal places (due to floating-point representation, for example) is particularly likely to convert differently between the two paths. For example, a header cell holding the date.time serial `43920.708333333328` produces field name `X_4392070833` under **Excel** and `X_43920708333333328` under **Excel Native**. When the header cell is stored as text in the workbook, **Excel Native** reads it as-is, with no numeric conversion step. To avoid mismatches, use the same import type consistently for a given template, or store header values as text so the field names are the same regardless of which type is used.

**Note:** When using the **Excel** import type, operations on this tab (such as **Get Sheet Names**, **Get Used Range**, and **Get Range List**) may be slow, because each one opens the `.xlsx` file through Excel COM automation, which carries a start-up delay. If you experience slow response, use the **Excel Native** import type instead.
