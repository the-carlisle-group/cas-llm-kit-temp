
# WizEditRecords

Displays records in a RecordSet object for viewing and editing.

The RecordSet property specifies the RecordSet object to edit.

The AllowInsertDelete property specifies whether or not records may be inserted or deleted, using &lt;ctrl+Insert&gt; and &lt;ctrl+Delete&gt;, or simply by cursoring down with the down arrow key. It defaults to 0.

The SelStatement property specifies a selection statement, defining a subset of records to display. The Fields property specifies what fields to display. If AllowInsertDelete is set to 1, then both of these properties are ignored.

The LockedFields property specifies fields that should be displayed but not editable.

The Run method presents the page to the user for editing. If the user has changed any values, these changes will be instantiated in the RecordSet object specified as the RecordSet property.
