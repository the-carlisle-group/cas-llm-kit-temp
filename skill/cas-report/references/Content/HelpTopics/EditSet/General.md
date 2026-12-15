
## General

![](../../../images/edit-set-general-tab.png)

- **Title** - Type in the Title you want to appear on your edit set report.

- **Subtitle** - Type in the Subtitle you want to appear on your edit set report.

- **Page Layout** - Select the Page Setup you would like to use for your output. See [Page Setup](#Content/HelpTopics/PageSetup/index).

- **Action** - Select the Action you would like to take for this edit set:

    - **Summary Report** - The summary report shows the number of records that fall under each selection statement in the edit set. In general, you will want to run this and inspect the results before running a detail report. A summary report may be run on a 'relative' or 'absolute' basis. Regardless of the basis, the totals at the end of the report are on the net number of records.

    - **Detail Report** - The detail report shows the edits or errors that apply to each record. Only records with one or more edits or errors are displayed. In general, you should inspect the results of the summary report first and turn particular edits off, as an indiscriminately run detail report can be needlessly lengthy. If every loan in a 5,000 record portfolio is missing the property type, you probably don't want to print out that fact for each record.

    - **View Records by Edit** - This option will allow you to view each record in the database that falls within your edit. It will display the relevant fields, plus any fields listed under *Key fields for detail and view*. The fields listed under each edit may also be modified in the generated view.

    - **Create Edit Field** - It is sometimes useful to have the information in the detail report embedded in a field in the database for further analysis. This option will create a field that shows all of the edits or errors that apply to the corresponding records.

    - **Create Error by Records File** - This option generates a CAS file that is populated with details of CAS records flagged by the edits.

    - **Create Excel Report** - An Excel file with one summary tab and additional tabs containing loan information related to records that fall into each edit. (See help for Edit Set [Options](#Content/HelpTopics/EditSet/Options))

- **Options** - Select any desired Options for your edit set:

    - **Relative Basis** - Unless the relative basis option is selected, edits are applied on an absolute basis. In other words, records may fall under one or more of the edit or error checks in a particular set and consequently the total number of 'errors' in a database may be more than the number of records. The relative basis option allows you to change this behavior. If applied, records will be 'thrown-out' of the database. The order of the selection statements is now important. If the first selection statement hits, say, 10 records, then those 10 records are removed before subsequent statements. In effect, then, for each record, only the first edit or error counts.

    - **Omit Zero Rows** - This applies to **Summary** reports only. Select this option if you do not want to display any edit sets where the result is zero. That is, if there are *no* errors in the database for one of your selected edits, then the report will not display that edit.

    - **Space Detail Report** - This option applies to **Detail** reports only. It adds more space between each line of your report for any editing or corrections you may wish to fill in by hand.

    - **Do Not Re-calc Edits on Run** - This option only produces the report associated with the edit set. It does not re-run the edit checks.

- **Key Fields for Detail and View** - A comma separated list of fields, that will be displayed for all edits when viewing detailed output, should be entered here. Usually, a key field like LOANID is entered at a minimum.
