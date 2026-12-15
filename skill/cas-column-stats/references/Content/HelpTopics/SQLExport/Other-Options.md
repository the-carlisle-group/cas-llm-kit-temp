## Other Options

Override default connection parameters.

![](../../../images/sql-export-final-config.png)

- Block Size
    
    How many records to send with each database request.  A smaller block size may be beneficial when on a slow network connection.

- ADO Insert Options

    Specify the method used by the Windows driver to send the commands.

- Insert via Record Set

    Works on a set or Records.  This is the proffered CAS option. See W3C for details.

    - Insert via Command Object

        Executes a single query on a database. See W3C for details.
    
    - Additional connection parameters

        Any additional parameters to append to the Data Source connection string.

    - Bad dates as nulls?
        
        Specify if invalid CAS dates are converted to a database null.  By default, a 0 will be inserted.

    - Enable Code Mapping

        Use code mapping definitions.
