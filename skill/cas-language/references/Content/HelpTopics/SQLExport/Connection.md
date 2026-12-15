
## Connection

The Connection tab is used to define the data-source connection parameters and the action to be performed on that source.

![](../../../images/sql-export-connection-setup.png)

- User ID        
    
    Username for the data-source.  This is optional if the username is stored in the Windows ODBC connection or no authentication is required.

- Password
    
    Password for the data-source.  This is optional if the password is stored in the Windows ODBC connection or no authentication is required.

- Provider

    The drop-down is automatically populated with all compatible ADO data-sources.  You may not see your source if it's a 32bit driver with a 64bit application and vice versa.

    ![](../../../images/sql-export-connection-test.png)

- Data Source        
    
    List of available Windows ODBC data-sources. Alternatively you can type in a complete connection string that corresponds to the selected Provider and data-source.

    You should select the "{Microsoft OLE DB Provider for ODBC Drivers - [MSDASQL]}" provider if an existing Windows ODBC data-source is selected.

- Table Name        
    
    Table name to create update if it already exists.  You can populate the table name list by clicking "Connect and populate options."  This will only work after the Data Source and Provider are set.

    ![](../../../images/sql-export-connection-success.png)

## Export Options

- Export Options        
    
    Define what will happen when the SQL Export object is executed.

- Delete and recreate table, add (insert) records        
    Delete and recreate the current table using field names and data-types defined on the Field Layout tab.

- Clear existing table, add (insert)        

    Delete all existing records and insert records included in the export. Field Layout must match the existing database schema.

- Add (insert) records        

    Add records to the table. Field Layout must match the existing database schema.  The Add operation does not check for existing records based on a key.

-  Update existing records based on key(s)        
    
    Use the key field(s) to update only the matching records. Field Layout must match the existing database schema.

- Connect and populate options

	This will verify your connection parameters and populate the Table Name drop-down with any existing table names.  The Provider and Data Source properties must be defined before clicking the button.


Note<sup>1</sup>

UserID and Password may be stored as part of the connection string in the "Data Source" box.

Note<sup>2</sup>

If the provider is not shown, it may have been created under the incorrect Windows ODBC architecture.  The ODBC connection and application architecture must correspond. I.E. 32 or 64bit.

Note<sup>3</sup>

*OLE DB connection parameters* without ODBC must be defined in the "Additional connection parameters" textbox under the "Other Options" tab.
