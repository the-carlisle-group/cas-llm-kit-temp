# CAS Reports and Excel Named Ranges

Many CAS reports that have outputs to Excel also generate a Named Range reference to user convenience. CAS will do it's best to name the ranges according to the report Title, Expression, Field Name, or Description. If the range name cannot be created due to Excel limitation, CAS will do it's best to continue with the name prefixed with "Named_Range_".

## Example

For example, the CAS field "OPT2" cannot be defined as a Excel Named Range. OPT2 can be interpreted as a cell reference. In this case CAS will convert OPT2 to Named_Range_OPT2.
