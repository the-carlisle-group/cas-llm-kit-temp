## Field Layout

Define the export fields and types.  Currently only existing fields can be defined.  Future CAS 7 update will allow users to calculate fields using expressions.

The definition grid has three columns: CAS Field, Export Name and SQL Data Type.  Each row of grid represent one column to export.

![](../../../images/sql-export-field-layout.png)


- CAS Field
    
    CAS Field that will be exported into the database.  You can type the name or use the drop-down, which will list all available fields.

- Export Name

    What the exported name will be called in the database.  The CAS name will be used if the cell is omitted.  It's encourage to specify the name if updating a table.  This will ensure that correct columns are appended or modified.

- CAS Field

    CAS Field that will be exported into the database.  You can type the name or use the drop-down, which will list all available fields.

- SQL Data Type

    The SQL data type equivalent in the database schema.  The SQL Data Type drop-down will be populated after clicking the Connect and populate button.

    <img src="../../../images/sql-export-field-mapping.png" alt="SQL Export Field Mapping" style="max-height: 400px; width: auto;" />

    Some databases, like SQL Server, may require the default data type to be modified with a format string.  This will require you to know the format defined in the database schema.  Types like VarChar and Decimal may need formats like VarChar(10) and Decimal (10,2)

    [See W3Schools for more details.](http://www.w3schools.com/sql/sql_datatypes.asp)
