
# CAS Scripting

CAS scripting is an object-oriented automation language for extending and automating CAS functionality. Scripts can accomplish complex tasks that would otherwise require many manual steps, such as running reports, processing data, manipulating files, and interacting with users.

Scripts are written by creating objects, calling methods on them, and reading or setting properties. **Start with the [Scripting Rules](#Content/Scripting/HowTo/Scripting-Rules) guide** for a complete overview of the scripting language, syntax, and conventions.

## Key Objects

The following objects are the most commonly used in CAS scripting.

### CAS Integration

| Object | Description |
|--------|-------------|
| [CasSession](#Content/Scripting/Objects/CasSession/index) | Provides access to the current CAS session |
| [CasItems](#Content/Scripting/Objects/CasItems/index) | Provides access to CAS items from the current CAS file or a RecordSet |
| [RecordSet.RunCASReport](#Content/Scripting/Objects/RecordSet/RunCASReport) | Runs a report stored in the CAS file against a RecordSet and returns the output as HTML, PDF, Excel, or an ExcelFile |

### Data

| Object | Description |
|--------|-------------|
| [RecordSet](#Content/Scripting/Objects/RecordSet/index) | A full virtual CAS file in memory, including its data table, items, and layouts. A script can work with several RecordSets at once. |
| [Record](#Content/Scripting/Objects/Record/index) | Manages and manipulates an individual RecordSet record |
| [Field](#Content/Scripting/Objects/Field/index) | Generates or modifies RecordSet fields |

### Basic Types

| Object | Description |
|--------|-------------|
| [CharString](#Content/Scripting/Objects/CharString/index) | Represents a character string |
| [Numeric](#Content/Scripting/Objects/Numeric/index) | Represents a single integer or float |
| [DateStamp](#Content/Scripting/Objects/DateStamp/index) | Manages and manipulates a date |
| [Boolean](#Content/Scripting/Objects/Boolean/index) | Represents a Boolean (true/false) value |

### Collections

| Object | Description |
|--------|-------------|
| [StringList](#Content/Scripting/Objects/StringList/index) | Represents a list of strings |
| [NumericList](#Content/Scripting/Objects/NumericList/index) | Manages a list of numbers |
| [DateList](#Content/Scripting/Objects/DateList/index) | Manages a list of dates |
| [HashMap](#Content/Scripting/Objects/HashMap/index) | A key-value store for scripting objects |


### External Files and Communication

| Object | Description |
|--------|-------------|
| [ExcelFile](#Content/Scripting/Objects/ExcelFile/index) | Provides access to Microsoft Excel files |
| [TextFile](#Content/Scripting/Objects/TextFile/index) | Creates or manipulates a simple text file |
| [Shell](#Content/Scripting/Objects/Shell/index) | Runs operating system commands |
| [Mail](#Content/Scripting/Objects/Mail/index) | Sends an email message |
| [SQLImport](#Content/Scripting/Objects/SQLImport/index) | Imports from an ODBC or ADO data source |
| [SQLExport](#Content/Scripting/Objects/SQLExport/index) | Exports data to an ODBC or ADO data source |
| [Shell.ReadCSV](#Content/Scripting/Objects/Shell/ReadCSV) | Reads one or more CSV files into a RecordSet (all fields as Text) |
| [Shell.ReadExcelSheet](#Content/Scripting/Objects/Shell/ReadExcelSheet) | Reads an Excel worksheet into a RecordSet without Excel installed (.xlsx only, all fields as Text) |

### User Interaction

| Object | Description |
|--------|-------------|
| [Wizard](#Content/Scripting/Objects/Wizard/index) | Presents a multi-page dialog to guide users through a task |
