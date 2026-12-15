
# FlipDB

FlipDB is a relational database management system built into CAS that was designed to solve complex data problems from the mortgage and asset finance business.

### Example

```
⍝ Set the path to the FlipDB project directory
projectPath←CharString.New'c:\Databases\FDBPROJ'

⍝ Start a new FlipDB instance with the specified project path
fi←FlipDB.StartInstance projectPath

⍝ Open the 'SandP' database from the FlipDB instance
db←fi.OpenDatabase'SandP'

⍝ Retrieve the 'SP' table from the database
tbl←db.GetTable'SP'

⍝ Convert the FlipDB table to a DataTable object
dtb←tbl.ToDataTable''

⍝ Convert the DataTable to a CAS RecordSet for further processing
rs←FlipDB.DataTableToRecordSet dtb

⍝ Close the 'SandP' database
fi.CloseDatabase'SandP'

⍝ Close the FlipDB instance and release resources
fi.Close''
```
