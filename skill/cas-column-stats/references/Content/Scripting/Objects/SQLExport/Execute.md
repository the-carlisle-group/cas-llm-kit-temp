# Execute
Exports the data according to the right argument and return a Result object with the export status and the process will not stop on SQL errors.

*Create*

>The table is deleted and re-created. The field types are preserved, and all of the records added to the table.

*Append*

>All records added to the table..

*Create, Clear and Append all use the SQL INSERT statement to add rows. The particular table you are writing to may or may not allow duplicate rows to be added, and may generate an error if duplicate rows are found.*

*Update*

>Records in the RecordSet are used to update the table according to a "where" clause generated from the KeyFields property. 

>If, as defined by the KeyFields property, there are duplicate records in the RecordSet, then a single record in the data source table may be updated multiple times

>If the "where" clause identifies multiple records in the data source, then a single record in the RecordSet will update multiple records in the data source table. No new records are added to the table. 

>If the table are either explicitly set in the export layout, or field types are generated on the fly to match the CAS columns being exported. Once the table is created, all of the records specified by the RecordSet property are added.

*Clear*

>All records in the table will be deleted.  The table must exist.


The Execute method returns a Result object. 

>The ErrorCode property, a Numeric object, of the Result object is 0 if the export is successful, or 1 if it fails. 
>
>If it fails, the ErrorMessage property (a CharString object) of the Result object contains a string with the error message that is passed back by ADO or ODBC.
