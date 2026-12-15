# CAS Report - Report Item

**Note:** All reports can be created by clicking on the Reports and Programs tree-view, going to the right side of the view and right-clicking and selecting *New, Report...*

![](../../images/cas-report-intro-fig-1.png)

Figure 1

A **CAS Report** consists of an ordered series of *Items*. Each *Item* defines a breakout, or frequency distribution on a particular field or fields. The **CAS Report** icon has properties that affect the entire report, and each *Item* icon within the **CAS Report** has properties that affect only the respective item.

You can define the line items of a breakout in one of three ways:

1. By the unique values of an existing field. You may apply the range, top, and map features.
2. By the unique values of a calculation expression. The range and top and map features may be applied.
3. By explicit selection criteria as defined by a partition.

Right-click on the newly created **CAS Report** icon and select **Properties**.

![](../../images/cas-report-intro-fig-2.png)

Figure 2

Figure 2 highlights the six styles of report items that may be created within the **CAS Report**.

## Style Output Examples

### Report Item
Most commonly used, the Report Item is a frequency report on a single break value with some statistics.

![](../../images/cas-report-intro-fig-2-1.png)

Figure 2.1

### Edit Set
A series of queries (known in CAS as Selection Statements) that can test data quality, underwriting guideline, etc... The Edit Set item of a CAS Report will only reference a stand-alone Edit Set Object defined outside the CAS Report.

![](../../images/cas-report-intro-fig-2-2.png)

Figure 2.2

### Multilevel Pooling
A frequency style report that allows multiple field break values.

![](../../images/cas-report-intro-fig-2-3.png)

Figure 2.3

### Cross Tab
Like a Pivot Table in Excel, a Cross Tab creates a report based on two fields.

![](../../images/cas-report-intro-fig-2-4.png)

Figure 2.4

### Partition
Partitions allow users to write queries (known in CAS as Selection Statements) that determine which records fall into each row of the report. Note that overlapping among selections can be enabled.

![](../../images/cas-report-intro-fig-2-5.png)

Figure 2.5

### Summary Edit
Summary Edits are a series or portfolio level summary expressions that can be tested against a Threshold value.

![](../../images/cas-report-intro-fig-2-6.png)

Figure 2.6

### Dictionary Wizard
This option will create a *Report Item* for each field selected.

![](../../images/cas-report-intro-fig-2-7.png)

Figure 2.7

## Items Tab

Each icon created by right-clicking in the dialog box and selecting **New** on this tab represents another report included when the CAS Report is executed. You may create as many of these reports as you like. The instructions for creating these reports are as follows. (**Note that each Item may be run individually as well).**

![](../../images/cas-report-intro-fig-3.png)

Figure 3

Right-click on the icon and select **Properties**. The following dialog box will appear (Note that when a new **Item** is created, the properties will be blank. The properties in Figure 3.1 are already populated for illustration purposes):

![](../../images/cas-report-intro-fig-3-1.png)

Figure 3.1

Fill in the tabs as indicated:

### Settings

**Item Title** - Text that will appear as a section break title (Optional)

**Title** - Type in the **Title** of the individual report that is in the break value heading

**Apply** - Toggle to **Yes** to include the item when running the CAS Report

**[Condition]** - Allows for running the item only if a condition is met and Apply is set to "**Yes-With Condition**"

**Run On** - Select **Field** If using an existing field to create the breakout. In addition, the report may be based on the result of a Calculation (see below) or apply only calculations defined on the Summary Stats tab.

**[Field]** - Select the field the report will be based on.

**[Calculation]** - If using a calculation expression to create the breakout, enter it here. In addition, the appropriate "Run On" property should be set. The calculation result may be text, numeric or date. Any feature that applies to an existing field (range, top) will also be applied to a calculated value. (Press F3 in the text box to bring up the Expression Builder to help you create your Calculation).

**[Selection]** - To limit the number of records for a particular breakout within the report you can enter a selection statement. For example, to show the PMI companies for loans with high LTVs, enter an appropriate selection statement. (You can double click in the text box or press F3 to bring up the Expression Builder to help you create your Selection Statement).

**[Range]** - Click **Edit** to group Numeric or Date fields into buckets (See Range Example Below).

**[Format]** - Enter the **format string** if the field selected is a numeric field. **CAS** will use the format in the *Dictionary* if this item is left blank. F3 will launch the CAS Format String Builder.

**[Top]** - On fields like ZIPCODE, which have many unique values but no appropriate way to range the data, you can enter a number (say, 10) in the **Top** item and a weight field, say, CURBAL, in the **Based on** box. **CAS** will then gather the top 10 values based on the CURBAL Field. All remaining values are gathered into the category OTHER.

### Range

Fill in as follows:

![](../../images/cas-report-intro-fig-3-2.png)

Figure 3.2

- **Apply** - Select the type of range you will be using. (The following list defines the various methods of ranging your data). Make sure the appropriate information is supplied in the corresponding **Regular, Date,** or **Custom** sections if you select that type of range. If you select *Auto*, **CAS** will automatically range the data as appropriate, and you do not need to fill in any additional information.

- **Regular Range** - To group a field into equal sized buckets, simply set the starting point, ending point, and increment (From, To, By) of the range. **CAS** will automatically create a bucket to capture any data greater than the specified end point and lower than the specified starting point. You can never inadvertently exclude data with a range.

- **Custom Range** - To group a field into unequal sized buckets, use the custom range. Simply set the break points of the range. For example, to group the LTV Field from 0 to 60, and from 60 to 80, and from 80 to 110, enter the custom range as:

  **0**
  **60**
  **80**
  **110**

  You can also use the custom range as follows:

  **0 to 50 by 10**
  **55**
  **75**
  **90**
  **100 to 500 by 100**
  **800**
  **1200**

- **Date Range** - Date fields may be ranged weekly, monthly, quarterly, semi-annually, and annually. Optionally, you may specify a start date and an end date.

- **Bounds** - You may specify the way **CAS** handles the bounds of a range. To make the data within a bucket greater than or equal to the lower bound and strictly less than the upper bound, use the option: L <= X < U. To make the data in a bucket strictly greater than the lower bound and less than or equal to the upper bound, use L < X <= U.

- **Descending Order** - All ranges should be entered in ascending order. To get a range in descending order, select the *Descending Order* option.

- **Decoration Options** - Select any desired decoration options

### Column Statistics

Fill in the layout as follows:

![](../../images/cas-report-intro-fig-3-3.png)

Figure 3.3

**Use Stats Below** - Select this option to apply stats as defined on this tab. You may also reference Column Statistic items as defined in the CAS Treeview '\\Reports and Programs\\System Folders\\Column Statistics'.

**On** - Allows you to turn On/Off individual Statistics, determining whether or not they are executed and included in the output.

**Description** - Type in the **Description** of the column header. Use a slash (/) to indicate a line break for a multi-line title. You may have as many lines in the column titles as you wish.

**Format** - Enter the **Format** to be used for displaying the *Expression* output. Selecting F3 will launch the **CAS Format String Builder**.

**Expression** - Type in the **Summary Expression** for the column. F3 will launch the **CAS** Expression Builder.

**[Condition]** - A conditional statement may be applied to force **CAS** to include/exclude specific **Column Statistics**.

**[Sort]** - Enter a '**1**' for ascending order and a '**-1**' for descending order.

**[Align]** - Override the default CAS alignment for text or numeric output

**NOTE:** CAS Reports have a 'natural' ordering, and in most cases, it will be unnecessary to explicitly sort the summary table using this feature.

For numeric fields, the ordering of a summary table is:

1) Ascending order if not ranged.
2) Ascending order if ranged.
3) Descending order if ranged and the descending box is checked in **Range** properties.
4) In descending order of a weight field if the **Top** feature is selected

While for a text field, the ordering is:

1) Alphabetical
2) In descending order of a weight field if the **Top** feature is selected.

If a field is listed in 'File->Field Codes' in the order of the actual codes as they are listed. To save these parameters, click **Ok**.

### Summary Stats

Summary statistics will appear at the bottom of each individual item. To display summary statistics without a breakout on a field, select Summary Statistics in the **Run On** property on the **Settings** tab.

![](../../images/cas-report-intro-fig-3-4.png)

Figure 3.4

Fill in the layout as follows:

**On** - Determines if a statistic is included in the output

**Description** - Type in the **Description** of the column. Use a slash (/) to indicate a line break for a multi-line title. You may have as many lines in the column titles as you wish.

**Format** - Enter the **format** to be used for displaying the column. F3 will launch the Format String Builder.

**Expression** - Type in the **Summary Expression** for the column. F3 will launch the CAS Expression Builder.

### Footnote

![](../../images/cas-report-intro-fig-3-5.png)

Figure 3.5

Enter any footnotes you would like to appear with the report.

### Comment

Provides a space to store notes about the item. The comments are not displayed in any output.

### Excel Output

![](../../images/cas-report-intro-fig-3-6.png)

Figure 3.6

**Set Named Range** - Names the Range Used in the Excel output. The Description on the Settings tab is used if this property is not defined.


Click *OK* to close the active **Item** window.
