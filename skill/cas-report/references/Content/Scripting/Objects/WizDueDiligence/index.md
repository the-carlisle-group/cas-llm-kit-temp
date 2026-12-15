
# WizDueDiligence

Displays a record for viewing and editing.

The Layout property specifies a Form item.

The Table property specifies the name of a LoanBook table. If not specified, the table defaults to the table specified in the Form item.

The KeyValue property specifies the record key [Currently required, though redundant].

The ShowAttachments property specifies whether or not file attachments are displayed. It defaults to 1.

The Confirm property specifies whether or not a checkbox confirm column is displayed. It defaults to 0.

The Record property specifies a record object containing the record to be edited.

The ResultRecord property returns the changed record (the original record is not changed).

The GetFieldList method returns a comma separated list of field names suitable for assigning to the Fields property of the LoanBookQuery object, in order to return a record with fields that correspond to the layout.
