# Working With Ranges
![](../../images/range-default-view.png)

### Apply 
Select the type of range you will be using. 

The following list defines the various methods of ranging your data:

- Regular
- Custom
- Date
- Auto

Make sure the appropriate information is supplied in the corresponding Regular, Date, or Custom sections if you select that type of range.  

If you select Auto, CAS will automatically range the data as appropriate, and you do not need to fill in any additional information.

#### Regular Range 
To group a field into equal-sized buckets, simply set the starting point, ending point, and increment (From, To, By) of the range. CAS will automatically create a bucket to capture any data greater than the specified end point and lower than the specified starting point. You can never inadvertently exclude data with a range. If the starting point (From) is left empty, CAS will use the lowest value of the field as the starting point. The same applies to the ending point; the highest field value will be used if the ending point (To) is left empty. 

The ***"By"*** increment value is always required.

#### Date Range
Date fields may be ranged weekly, monthly, quarterly, semi-annually, and annually. Optionally, you may specify a start date and an end date.
 
#### Custom Range
To group a field into unequal-sized buckets, use the custom range. Simply set the break points of the range. For example, to group the LTV field from 0 to 60, from 60 to 80, and from 80 to 110, enter the custom range as:

```
0
60
80
110
```

You can also use the custom range as follows:

```
0 to 50 by 10
50
75
90
100 to 500 by 100
800
1200
```

```
0 to 250000 by 50000
500000
600000
750000
1000000
1000000 to 5000000 by 1000000
```

You can always test your definition by pressing the *Refresh* button.

![](../../images/range-custom-example.png)

#### Bounds
You may specify the way CAS handles the bounds of a range. To make the data within a bucket greater than or equal to the lower bound and strictly less than the upper bound, use the option:  L <= x < U.

To make the data in a bucket strictly greater than the lower bound and less than or equal to the upper bound, use L < x <= U.  

#### Descending Order
All ranges should be entered in ascending order. To get a range in descending order, select the Descending Order option.

#### Decoration Options
Select any desired decoration options.

#### From/To 
Represents the text or symbol that you want to appear between the lower (From) and upper (To) range bounds displayed in the buckets.

#### Low end 
Indicates the symbols or text you want to use when there are values lower than the setting entered into the 'From' box. 

#### High end 
Indicates the symbols or text you want to use when there are values higher than the setting entered into the range 'To' box.

#### Format
Defines the appearance of range values. For a numeric field, there are frequently used selections on the drop-down list. You can also type in any format string if not listed. For a date field, CAS generally applies the default formats based on the date increment option (by) when Default or G\<ZZZZ-ZZ-Z9\> is selected. Additional date format options can be selected from the drop-down list.
