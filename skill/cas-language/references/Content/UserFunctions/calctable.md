# calctable<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Run a calculation table. Similar to a 'case' statement.

### Description

For a full description of what a calculation table is, see help topic Calculation Tables

Note: The calctable user function cannot be used in the Multilevel Pooling report.

Note: calctable is always executed on the full file, including in reports.

### Examples
```
calctable 'Calculate Dates'
```

### Syntax

```
calctable CalcTableName
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CalcTableName | Text | Constant | Name of the calculation table to execute | No | 

### Result
Type: Text, Date, Numeric

Field based on the input calculation table.
