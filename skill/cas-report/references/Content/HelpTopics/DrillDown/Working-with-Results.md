
## Working with Drill-Down Results

The Results pane in the Drill-Down window provides a means for drilling down into the statistical data details and for working with subsets of the data to edit that data, create reports from it or export it to Excel.

### Drilling-down Through Grouped Data

To drill-down through grouped field data in the tree:

- Click the ![](../../../images/plus-sign-expand.png) boxed plus sign icon to drill-down one level of grouped data at a time.

  or

- Click the **Expand All** button to drill-down through all field grouped data levels.

  To collapse all expanded field grouped data levels, click the **Collapse All** button.

Note that if you used a slash in the Group Fields box, the two options above only work on grouped field data preceding the slash.

#### To drill-down into grouped field data following a slash

1. Right-click on the grouped field data.

2. In the pop-up menu, click on **Drill Records**.

   ![](../../../images/drilldown-drill-records.png)

   This action processes (evaluates) and displays the field data that follows the slash and precedes the next slash (if multiple slashes were used). In our example, we have two grouped fields after the slash; CURBAL and ORIGDATE. Therefore, the grouped data for both were processed and are available in the Results pane.

   ![](../../../images/drilldown-drill-records-results.png)

3. If additional slashes were used, repeat steps 1 and 2 to drill-down into additional grouped fields of data.

#### To drill-down to record level data

1. Right-click on the specific grouped field data for which you want to view records.

2. In the pop-up menu, click on **View Records**.

   ![](../../../images/drilldown-view-records.png)

   The associated records are displayed in the Results pane.

   ![](../../../images/drilldown-view-records-results.png)

#### To view records in a new window

1. Select the grouped field data or record(s) you want.

   To select multiple grouped fields or records, you can press Ctrl and then click on the data rows you want, or click on the first row and drag through additional rows.

2. Right-click on the highlighted data.

3. In the pop-up menu, click on **View Records in New Window**.

   ![](../../../images/drilldown-view-records-new-window.png)

   A window opens displaying the selected records.

   ![](../../../images/drilldown-view-records-new-window-results.png)

   From the view window you can perform several other tasks using CAS standard functionality:
   - Save the report (File > Save As).
   - Print the report (File > Print or click the Print button)
   - Close the report (File > Close or click the window's Close button)
   - Select and copy one or more records with or without headers (Edit > Copy or Ctrl + C, Edit > Copy with headers).
   - Find specific data or text (Edit > Find).
   - Go to a specific column of data (Edit > Go to Column).
   - Sort data by a specific column or multiple columns (Sort Up, Down, Multi-Column).
   - Restore the default data sort order (Sort > Restore).

### Editing Record Data

**NOTE:** To edit data in a record you first need to drill-down to the record level.

The editing of record data cannot be accomplished from within the Results pane. Instead, you must open the records in a new window.

To edit records in a new window:

1. Select the grouped field data or record(s) you want.

   To select multiple grouped fields or records, you can press Ctrl and then click on the data rows you want, or click on the first row and drag through additional rows.

2. Right-click on the highlighted data.

3. In the pop-up menu, click on **Edit Records in New Window**.

   ![](../../../images/drilldown-edit-records-new-window.png)

   A window opens displaying the selected records.

   ![](../../../images/drilldown-edit-records-new-window-results.png)

4. To edit the data in a cell:
   1. Click on the cell to highlight the current data value.
   2. Type the new data value.

   In addition to editing capabilities, you can also perform any of the following tasks in the view window by using CAS standard functionality:
   - Select to accept any edits you make (File > OK, or click the OK button).
   - Print the report (File > Print, or click the Print button)
   - Save the report (File > Save As).
   - Close the report (File > Close or click the window's Close button)
   - Undo a change (Edit > Undo, or click the Undo button).
   - Cut the data from one or more cells (Edit > Cut or click the Cut button). The data is saved to the clipboard.
   - Copy one or more data cells with or without headers (Edit > Copy, or Ctrl + C - to include headers Edit > Copy with headers).
   - Paste what is saved to the clipboard into one or more data cells (Edit > Paste or Ctrl + V, or click the Paste button).
   - Remove the data from one or more cells (Edit > Delete).
   - Insert a new data row into the report table (Edit > Insert Row).
   - Remove a data row from the report table (Edit > Delete Row).
   - Find specific data or text (Edit > Find).
   - Find and replace specific data or text (Edit > Replace).
   - Go to a specific column of data (Edit > Go to Column).
   - Freeze a cell or cells, a row or rows, a column or columns of data so they cannot be edited (Edit > Freeze).
   - Unfreeze a cell or cells, a row or rows, a column or columns of data that have been frozen so they can be edited (Edit > Unfreeze).
   - Sort data by a specific column or multiple columns (Sort Up, Down, Multi-Column).
   - Restore the default data sort order (Sort > Restore).

5. When finished making changes, click the **OK** button to save your changes and close the window.

### Running a Report on Selected Records

To run a report on specific data:

1. Select the grouped field data or record(s) you want.

   To select multiple grouped fields of data or records, you can press Ctrl and then click on the data rows you want, or press Shift and then drag through data rows.

2. Right-click on the highlighted data.

3. Choose one of the following from the pop-up menu:

   **To select one, multiple, or all reports:**

   1. Click on **Show All Reports**.

      ![](../../../images/drilldown-show-all-reports.png)

      A Report objects window opens.

      ![](../../../images/drilldown-report-objects-window.png)

      Note that in our example we selected three different reports.

   2. Browse through the list and select all the reports you want to run.

   3. Click **OK**.

      Each report opens in a new window.

      Below is an example of one of the three reports we selected.

      ![](../../../images/drilldown-report-result.png)

   **To select a specific CAS Item or Script report:**

   1. Click on **Reports**.
   2. Click on either **CAS Items** or **Scripts**.
   3. Click on the type of CAS Item or Script report type.

      In our example we chose the 'Table Report' report type. Your available report types are probably different, as report types are user defined.

   4. Click on the report name.

      ![](../../../images/drilldown-select-report.png)

      In our example we chose the 'State Distribution' report. Your reports are probably different, as reports are also user defined.

      If you have selected an actual report (as we did in our example), the report opens in a new window.

      ![](../../../images/drilldown-report-result.png)

4. When finished working with the report, click the report window Close button.

### Exporting Data Records to Excel

In CAS you have the capability to export one or more records from the Drill-Down results to an Excel spreadsheet.

To export records to Excel:

1. Select the grouped field data or record(s) you want to export.

   To select multiple grouped fields of data or records, you can press Ctrl and then click on the data rows you want, or press Shift and then drag through data rows.

2. Right-click on the highlighted data.

3. In the pop-up menu, click on **Export to Excel**.

   ![](../../../images/drilldown-export-to-excel.png)

   The selected grouped data is copied into an Excel spreadsheet.
