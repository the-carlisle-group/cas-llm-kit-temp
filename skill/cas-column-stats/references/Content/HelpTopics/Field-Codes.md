# Field Codes
CAS allows you to store descriptions and codes for fields. Field codes are just a list of values and descriptions attached to a field name. For example:

Field Name|Description|Code
--|--|--
PROPTYPE|Condo|C
&nbsp;|Single Family|SF
&nbsp;|Town House|TH
&nbsp;|Multi Family|MF

Field Codes are stored independently of both the data dictionary and the data reference. Therefore, a field does not have to exist in order for you to set up codes. In addition, deleting a field will not delete any associated code descriptions. By definition, if an entry in the field code table exists, then that field is said to be 'coded'.

Field descriptions are used by reports to display data in a more useful format. They are applied AFTER any summarizing. This means that if you assign two or more values to the same description, they will not be combined on a summary report. In general, you should use this feature only for descriptive purposes, and not to map, convert, or summarize data. Note that the Tables Report has a facility for dynamic mapping and grouping that allows you to combine values on a summary report rather than hard-coding a new field.

### Why use codes?
It is useful to code any field that has a relatively small number of unique values. This makes it much easier to write selection statements. For example, it is simpler to write:

`LOANPURP in 'CO,CN,LTF'`

than it is to write:

`LOANPURP in 'Cash-out, Construction, Loan to Facilitate'`

It is also much easier to remember what the values of the field are. In addition, as files get very large and memory is at a premium, coded fields are much more space efficient. With 250,000 records, a 2-character coded field uses half a megabyte of memory; a 20-character descriptive field uses 5 megabytes of memory. Finally, of course, you generally want the descriptions to print out on reports rather than the underlying code.
