
# FieldCheck
The RecordSet property specifies a RecordSet to operate on. The ReferenceRecordSet property specifies a RecordSet whose data reference and field codes are referred to. The UseDataHashMap property (0 by default) indicates whether the data HashMap is used instead of the data reference.

The Fields property is CharString object that specifies a list of fields. The AddFields method adds a list of field names to the Field property. The RemoveFields property specifies whether or not the fields listed in Fields property will be included or excluded from the data reference.

The GetLayout method retrieves a field check layout from CAS. The argument for this method is a FieldCheck CAS item.

The Execute method runs a checking operation and generates the following properties; InvalidTypeFields, Unrecognized, Missing, InvalidCodes, ZeroBlank and ConstantValued.

The InvalidTypeFields property is a list of field(s) with non-standard data type. The UnrecognizedFields property is a list of field(s) unrecognized by the data reference. The MissingFields property is a list of field(s) in the data reference that is not found in the data HashMap. The InvalidCodeFields property is a list of field(s) with invalid field codes. The BlankZeroFields property is a list of field(s) whose values are all zero or all blank. The ConstantValuedFields property is a list of constant valued field(s).

The RTFReport method returns an RTF report. The GetDataTypeDetail method generates a 3-field RecordSet consisted of field names, data type of the master RecordSet, and data type of the referred RecordSet. It takes a string argument of property created by Execute method;

-InvalidTypeFields
-UnrecognizedFields
-MissingFields
-InvalidCodeFields
-BlankZeroFields
