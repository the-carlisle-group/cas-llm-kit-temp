
## Settings

Right-click on the icon and select Properties. The following dialog box will appear:

![](../../../../images/table-report-item-settings-tab.png)

- **Title**
  - Type in the title of the individual report.

- **Field**
  - If using an existing field to create the breakout, enter the field name here. In addition, the appropriate radio button should be selected in the Apply section (see below).

- **Format string**
  - Enter the format string if the field selected is a numeric field. CAS will use the format in the dictionary if this item is left blank. F3 will launch the CAS Format String Builder.

- **Calculation**
  - If using a calculation expression to create the breakout, enter it here. In addition, the appropriate radio button should be selected in the Apply section. The calculation result may be text or numeric. Any feature that applies to an existing field (range, top) will also be applied to a calculated value. Press F3 in the text box to bring up the Expression Builder to help you create your Calculation.

- **Selection**
  - To limit the number of records for a particular breakout within the report you can enter a selection statement. For example, to show the PMI companies for loans with high LTVs, enter an appropriate selection statement. (You can double click in the text box or press F3 to bring up the Expression Builder to help you create your Selection Statement).

- **Top**
  - On fields like ZIPCODE, which have many unique values but no appropriate way to range the data, you can enter a number (say, 10) in the Top item and a weight field, say, CURBAL, in the Based on box. CAS will then gather the top 10 values based on the CURBAL field. All remaining values are gathered into the category OTHER.

- **Apply**
  - The Apply box allows you to explicitly specify the method of creating a table. If you select any option other than None, be sure the corresponding text box is filled in. The options are:
    - **None** - Skip the entire item. This is equivalent to deleting the item in the table layout.
    - **Field** - Use an existing field to create the breakout.
    - **Calculation** - Use a calculation expression to create the breakout.
    - **Partition** - Use a partition to create the breakout.
    - **Stats Only** - Display only summary statistics and/or footnotes.

Click Apply to keep the settings.
