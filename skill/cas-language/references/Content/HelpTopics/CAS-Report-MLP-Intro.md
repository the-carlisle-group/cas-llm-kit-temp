# CAS Report - Multilevel Pooling Item

**Note:** All reports can be created by clicking on the Reports and Programs tree-view, going to the right side of the view, right-clicking and selecting *New, Report...*

![](../../images/cas-report-intro-fig-1.png)

Figure 1

A **CAS Report** consists of an ordered series of *Items*. Right-click on the newly created **CAS Report** icon and select **Properties**.


![](../../images/cas-report-mlp-intro-fig-2.png)

Figure 2

## Multilevel Pooling Item - MLP

This item allows for grouping by multiple fields.

Each icon created by right-clicking in the dialog box and selecting **New** on this tab represents another break value included when the MLP item is executed. You may create as many of these field breaks as you like. The *Multilevel Pooling* item appears below in Figure 3.

![](../../images/cas-report-mlp-intro-fig-3.png)

Figure 3

Right-click on the icon and select **Properties**. The following dialog box will appear:

![](../../images/cas-report-mlp-intro-fig-3-1.png)

Figure 3.1

### Settings

**[Item Title]** - Text that will appear as a section break title (optional)

**Apply** - Toggle to **Yes** to include the item output when running the CAS Report

**[Condition]** - Allows the item to run only if a condition is met and Apply is set to "**Yes-With Condition**"

**Run On** - Select **This Item** if defining all breakout *Properties* in the current item. In addition, the report may be based on the *Properties* of a Multilevel Pooling Report as defined outside the CAS Report. If using this method, select **Reference**

**[Reference]** - Select the stand-alone Multilevel Pooling Report, as defined in the CAS tree-view.

**[Selection]** - To limit the number of records for a particular breakout within the report, you can enter a selection statement. For example, to show the PMI companies for loans with high LTVs, enter an appropriate selection statement. You can double-click in the text box or press F3 to open the Expression Builder to help you create your Selection Statement.

**[Grand Total]** - Add a total row for all records included in the report

### Field Breaks

Right-click on the *Field Breaks* tab to add a new field break.

![](../../images/cas-report-mlp-intro-fig-3-2.png)

Figure 3.2

#### Properties

![](../../images/cas-report-mlp-intro-fig-3-3.png)

Figure 3.3

**Description** - Type the desired description of the break value.

**Apply** - Set to the desired break value source, usually a Field. A calculation result can also be used as a break value.

**[Calculation]** - CAS will use the result of an expression as a break value if the *Apply* property is set to *Calculation*.

**[Range]** - Click **Edit** to group Numeric or Date Fields into buckets (see Range Example below).

**[Format]** - Enter a display format string if the selected Field is numeric. **CAS** will use the format in the *Dictionary* if this item is left blank. F3 will launch the CAS Format String Builder.

**[Top]** - On fields like ZIPCODE, which have many unique values but no appropriate way to range the data, you can enter a number (say, 10) in the **Top** item and a weight field, say, CURBAL, in the **Based on** drop-down. **CAS** will then gather the top 10 values based on the CURBAL field. All remaining values are gathered into the category OTHER.

**[Subtotal]** - Add a total row for all records included in the group.

#### Range

Fill in as follows:

![](../../images/cas-report-mlp-intro-fig-3-4.png)

Figure 3.4

- **Apply** - Select the type of range you will be using. (The following list defines the various methods of ranging your data). Make sure the appropriate information is supplied in the corresponding **Regular**, **Date,** or **Custom** sections if you select that type of range. If you select *Auto*, **CAS** will automatically range the data as appropriate, and you do not need to fill in any additional information.

- **Regular Range**

  To group a field into equal sized buckets, simply set the starting point, ending point, and increment (From, To, By) of the range. **CAS** will automatically create a bucket to capture any data greater than the specified end point and lower than the specified starting point. You can never inadvertently exclude data with a range.

- **Custom Range**

  To group a field into unequal sized buckets, use the custom range. Simply set the break points of the range. For example, to group the LTV Field from 0 to 60, and from 60 to 80, and from 80 to 110, enter the custom range as:

  ```
  0
  60
  80
  110
  ```

  You can also use the custom range as follows:

  ```
  0 to 50 by 10
  55
  75
  90
  100 to 500 by 100
  800
  1200
  ```

- **Date Range** - Date Fields may be ranged weekly, monthly, quarterly, semi-annually, and annually. Optionally, you may specify a start date and an end date.

- **Bounds** - You may specify the way **CAS** handles the bounds of a range. To make the data within a bucket greater than or equal to the lower bound and strictly less than the upper bound, use the option: L <= X < U. To make the data in a bucket strictly greater than the lower bound and less than or equal to the upper bound, use L < X <= U.

- **Descending Order** - All ranges should be entered in ascending order. To get a range in descending order, select the *Descending Order* option.

- **Decoration Options** - Select any desired decoration options.

### Column Statistics

Fill in the layout as follows:

![](../../images/cas-report-mlp-intro-fig-4.png)

Figure 4

**Use Stats Below** - Select this option to apply stats as defined on this tab. You may also reference Column Statistic items as defined in the CAS tree-view '\Reports and Programs\System Folders\Column Statistics'.

**On** - Allows you to turn On/Off individual Statistics, determining whether or not they are executed and included in the output.

**Description** - Type the **Description** of the column header. Use a slash (/) to indicate a line break for a multi-line title. You may have as many lines in the column titles as you wish.

**Format** - Enter the **Format** to be used for displaying the *Expression* output. Selecting F3 will launch the **CAS Format String Builder**.

**Expression** - Type the **Summary Expression** for the column. F3 will launch the **CAS** Expression Builder.

**[Condition]** - A conditional statement may be applied to force **CAS** to include or exclude specific **Column Statistics**.

**[Sort]** - Enter a '**1**' for ascending order and a '**-1**' for descending order.

**[Align]** - Override the default CAS alignment for text or numeric output.

**NOTE:** CAS Reports have a 'natural' ordering, and in most cases, it will be unnecessary to explicitly sort the summary table using this feature.

For numeric fields, the ordering of a summary table is:

1) Ascending order if not ranged.
2) Ascending order if ranged.
3) Descending order if ranged and the descending box is checked in **Range** properties.
4) In descending order of a weight field if the **Top** feature is selected

While for a text field, the ordering is:

1) Alphabetical
2) In descending order of a weight field if the **Top** feature is selected.

If a field is listed in 'File->Field Codes', it will be shown in the order as they are listed. To save these parameters, click **OK**.

---

### Footnote

You may add text to the bottom of the item output.

![](../../images/cas-report-mlp-intro-fig-5.png)

Figure 5

### Comments

Provides a space to store notes about the item. The comments are not displayed in any output.

Click *OK* to close the active **Item** window.

Clicking *Run* will display the report output.

![](../../images/cas-report-mlp-intro-fig-6.png)


Figure 6
