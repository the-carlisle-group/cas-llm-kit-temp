# How do I create an Edit Set?

### What does an Edit Set do?

An Edit Set flags records that meet or fail specific criteria. You can flag bad data, missing data, data mismatches, and records with characteristics that are risky or don't meet guidelines. An Edit Set usually serves as a precursor to running strats, as it can quantify the invalid data in your file.

### How do I create an Edit Set?

Right-click *"New > Object > Edit Set"*.

Right-click on the icon and select *"Properties"*.

On the Edits tab, use CAS Selection Statements and a description you want to display in the output.

![](../../images/howtoedits-edits-tab.png)

When you run the Edit Set, the default output is a Summary Report. You can add more columns using the Column Stats tab.

![](../../images/howtoedits-result-html.png)

Another option is to use the "Create Edit Field" action from the General tab.

![](../../images/howtoedits-general-tab-create-edit-field.png)

This adds a field to your file. The default name of that field is ERROR. It contains a number or string of numbers that correspond to the edit which that record falls under. Below is a look at different unique values of the field ERROR, as they relate to the edits above.

![](../../images/howtoedits-mapping-view.png)
