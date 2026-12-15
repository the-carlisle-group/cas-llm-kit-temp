# What is a CAS Report?
The CAS Report item presents a user with tools that produce summarized output of several styles.

![](../../images/cas-report-overview-items-tab.png)

Each item created on the Items tab represents a new table in the output. There are six item styles: Report Item (for frequencies and summary statistics), Multilevel Pooling, CrossTab, Edits, Partition, and Summary Edits.

![](../../images/cas-report-item-styles.png)

Most often, a component will be a breakout on a particular field, with some summary statistics and a footnote or comments (as below). 

![](../../images/cas-report-breakout-example.png)

The items include some new options in CAS:

![](../../images/cas-report-new-options.png)

The item below runs only if the COUNTY field exists. 

![](../../images/cas-report-conditional-item.png)

![](../../images/cas-report-county-field-check.png)

The Partition item allows the user to select the records included in each row summary of the output table by writing a Selection Statement. 

![](../../images/cas-report-partition-selection.png)

The default behavior of this type of grouping is to disallow any overlapping. This means that if a record falls into one of the categories defined by a Selection Statement, it cannot be included in any subsequent selections.

![](../../images/cas-report-overlapping-behavior.png)
