
# ExcelFile

Provides access to Microsoft Excel files.

This object provides simplified access to the Excel object model. The ExcelFile object represents a file or workbook. Only one Excel session (the associated session) is created during a script, regardless of how many Excel files are opened or created.

All methods that operate on a specific sheet will operate on the active sheet. You can specify the active sheet with the SetActiveSheet method.

The associated Excel session is invisible by default. You can make it visible using the MakeVisible method. If the session remains invisible at the end of the script, it is shut down, and all open Excel files in that session are closed (this will not affect any other Excel sessions you may have running outside of CAS).

If the Excel session is visible at the end of a script, it remains visible, and becomes disassociated from the CAS session. All open Excel files within the session remain open, and the Excel session becomes your responsibility, as it is visible in the Windows task bar. A subsequent CAS script will create a new, independent Excel session.



ExcelFile.New accepts up to four arguments.

ExcelFile.New filePathText passwordText readOnlyBoolean newInstanceBoolean



To access an existing Excel file:

### Example

```
MyFile ← ExcelFile.Open 'c:\myfilename.xls'
```

To create a new Excel file:

### Example

```
MyFile ← ExcelFile.New ''
```

The New and Open methods can take a second CharString argument, which is a password for a protected file:

### Example

```
MF ← ExcelFile.New 'c:\files\xl.xlsx' 'mypassord'
```

Use the Close method to close the file:

### Example

```
MyFile.Close ''
```
