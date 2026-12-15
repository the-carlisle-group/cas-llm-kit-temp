
## CSV Settings

The CSV Settings tab controls how CAS reads delimited text files when import **Type** (set on the General tab) is **CSV**, **CSV UTF-8**, or **CSV UTF-16**.

![](../../../images/import-csv-settings.png)

### General

- **Delimiter**
  - Select the character that separates columns in each row (for example, comma or tab).

- **Text Qualifier(s)**
  - Select the text-qualifier character used to wrap text values (for example, double quotes).

- **Block Size in bytes**
  - Sets the read block size used while processing the file.

- **Default Date Format**
  - Sets the default date format used when date values are parsed from text.

- **First Line**
  - Sets the first line to read from the file. Use this to skip lines before the data starts.

### Options

- **Field names on 1st row**
  - When checked, CAS treats the first parsed row as header names.
  - When unchecked, CAS generates generic field names (`FIELD_1`, `FIELD_2`, ...) and treats all parsed rows as data.

- **Treat consecutive delimiters as one**
  - When enabled, repeated adjacent delimiters are treated as a single separator.

- **Single column omit delimiter check**
  - When enabled, CAS omits delimiter validation for single-column input.
