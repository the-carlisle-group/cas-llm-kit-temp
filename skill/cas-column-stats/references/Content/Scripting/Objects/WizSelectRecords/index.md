
# WizSelectRecords

Provides selection of one or more records from a record set.

The RecordSet property specifies a RecordSet object. The read-only properties SelRecords, RowNumbers, and SelectCount are instantiated after the Run method has been executed. The SelRecords property is a RecordSet object containing the selected records. The RowNumber property contains the row indices, in origin 0, of the selected records with respect to the original RecordSet. The SelectCount property specifies the number of records selected.

The Fields property specifies which fields are to be displayed to the user. The default value is all fields.
