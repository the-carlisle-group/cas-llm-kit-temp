# Global Selection Criteria
The global selection criteria form (accessed under the main menu item 'View/Selection Criteria') is a repository of instructions for selecting and grouping records. As such, it does not do anything on its own, but is generally used in conjunction with reports. For example, to run a frequency report on the STATE field only for loans with high LTVs, you need to enter the appropriate statement on the selection criteria form, highlight it, and then run the frequency report. You can inspect the effect of your current settings on the form by clicking on the Report button.

The global selection criteria form is very useful for fast, ad hoc analysis. It is easy to repeatedly change the selection criteria and run multiple reports for fast, interactive analysis.

In addition, most reports and other CAS facilities (like data exporting) have internal (or local) selection criteria. The local selection criteria is accessed on the pop-up menu of the report icon, right below the Properties menu.

When you run a report, either the local or the global selection criteria will be applied, but not both. This behavior is controlled individually for each report by a checkbox on the options tab of the internal selection criteria. If the checkbox labeled 'Disable' is checked, CAS applies the global selection criteria and ignores the local selection criteria.

### Selection Statements
A selection statement selects records from the database. Some examples:

To select high LTV loans:  

`LTV gt 80`

To select loans in the New York area:

`STATE in 'NY,NJ,CT'`

To select high balance primary homes:

`(OWNOCC in 'P') and (CURBAL gt 100000)`

To select loans that may have balloon payments:

`(MTDATE mdiff PTDATE) lt (crt CURBAL RATE PANDI )`

On the selection criteria form, you may highlight more than one statement. Multiple selection statements are combined with a logical AND. For example, highlighting:

`MARGIN=0`

`RATETYPE in 'A'`

is equivalent to writing and applying the single statement: (MARGIN=0) and (RATETYPE in 'A')

Note that the selection statements and calculations follow the same syntax. In fact, selection statements are calculations that evaluate to 1 or 0, true or false. This means that any selection statement may be used as a calculation to create a field of 1's and 0's. For a complete list of functions and examples, see the main menu item Help/CAS Functions.

### Grouping
Grouping is the process of classifying records into mutually exclusive pools. There are two ways to group. Group by Field will create groups based on the unique items of a particular field. Note that you can group by the unique combinations of any number of fields by entering each field name separated by a comma (for example: INDEX,MARGIN,NRADATE). A more flexible way to group is by Partition. A partition is simply a set of selection statements.

Selection statements may be combined with grouping. For example, applying the selection statement LTV>80 with the partition:

`OWNOCC in 'P,S'`

`OWNOCC in 'I'`

is equivalent to writing the partition:

`(LTV>80) and (OWNOCC in 'P,S')`

`(LTV>80) and (OWNOCC in 'I')`

You can think of selection statements as narrowing the universe of records, and then grouping as splitting up the remaining records into mutually exclusive sets.

CAS automatically forces partitions to produce mutually exclusive sets of records. For example, the partition

`RATETYPE in 'A'`

`LTV >80`

produces two sets of records where the first pool contains ARM loans and the second pool contains high LTV loans that are not ARMs. Thus, the above partition is equivalent to writing:

`RATETYPE in 'A'`

`(LTV >80) and (not RATETYPE in 'A')`

Note that if you are going to rely on this behavior, the ordering of your partition is important. You can override the default behavior of forcing mutually exclusive groups by checking the 'Allow overlapping partition' option on the selection criteria form. Grouping 'by field' will, by definition, produce mutually exclusive pools of data.

# Omit Statements
Sometimes it is useful to logically delete records rather than explicitly apply selection statements. This is accomplished in CAS by Omit Statements. Omit Statements are simply selection statements that work at a lower level. When multiple omit statements are applied, they are combined with a logical OR. (If two or more selection statements are applied, they are combined with a logical AND). You may reverse the net result of the omit statement by checking both the 'apply' and 'reverse' boxes in the omit section of the Selection Criteria dialog box.

As omit statements are a collection of selection statements that are OR'd together, they are much the same as an Edit Set. In fact, to do detailed analysis on omitted records, you can use the Edit Set facility.

# Add Field
The Add Field button on the global selection criteria form allows you to create a field based on the selection and grouping that is currently in effect. If no grouping is specified, CAS creates a numeric field of 1's and 0's, where the 1's specify the selected records. If grouping is specified, CAS creates a numeric field of 0's, 1's, 2's, 3's, etc., where 1's indicate records in the first group, 2's indicate records in the second group, etc. Zeros indicate records that don't fall into any group.
