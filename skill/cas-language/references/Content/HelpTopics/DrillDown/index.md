# Drill-Down

The Drill-Down feature is used to run statistical reports based on grouped and categorized information. The categorizations available for selection are based on the Fields, Ranges, Column Statistics, and Expressions that your company has created, or that you create on your own, based on your company's policies. A good understanding of these components allows you to take full advantage of the Drill-Down feature.

## Drill-Down Window

The Drill-Down window consists of three main areas: selections pane, actions pane and results pane. The selections pane is used to select the type of data you want to include, the columns you want to display for that data and the type of statistical report you want to run. The results pane displays the statistical data collected from the report run.

![](../../../images/drilldown-window.png)

### Selections Pane

The *Selections* pane provides the means for selecting and grouping the type of statistical data you want to appear in the results, and how you want those results laid out for viewing.

![](../../../images/drilldown-selection-pane.png)

### Actions Pane

The *Actions* pane provides buttons to run a test report, view field statistics, save an expression, and ignore the expression and close the window and access help. Additionally, it includes an option for selecting the number of records to display in the results.

![](../../../images/drilldown-actions-pane.png)

### Results Pane

The *Results* pane lists the results from a drill-down run. It provides a list of the grouped statistics in a tree structured format on the left side of the pane, with the corresponding data associated with each grouping level on the right. Each level in the tree structure is indicative of the fields entered in the Group Fields box. When you run a drill-down report, all levels of the grouped data are collapsed up to the first level (first field entered in the Group Field box) as shown in the following image. To view the next level, click on the ![](../../../images/plus-sign-expand.png) boxed plus sign to the left of the field's data value. To open all levels at once, click the Expand All button.

![](../../../images/drilldown-results-pane.png)

In the preceding image, all data values for the PROPTYPE 'Condo' are listed to the right of 'Condo' on the same row. This holds true for each of the PROPTYPE groupings (Det-Single Family, 2-Family, 3-Family, 4-Family, PUD and Other). As you drill-down into the remainder of each grouping you notice that the statistical data is also broken-down by each grouping, as shown in the following image.

![](../../../images/drilldown-results-expanded.png)

There are several right-click menu options that you can use on the data in the Results pane. You can:

- Run multiple or all reports on selected data records (Show All Reports).
- Run a specific CAS item or scripted report on selected data records (Reports).
- Drill-down into the individual records of the selected grouped data (View Records).
- View drilled-down selected data records in a different (new) window (View Records in New Window).
- Edit drill-down selected data records in a different (new) window (Edit Records in New Window).
- Process the next level of grouped data when using the slash (/) method to run grouped fields of data at different intervals (Drill Records).
- Export selected data records to an Excel spreadsheet (Export to Excel).
