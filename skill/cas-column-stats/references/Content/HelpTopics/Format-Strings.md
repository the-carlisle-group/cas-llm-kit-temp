# Format Strings
Format refers to a string of characters that defines the width of the field and the appearance of the field within that width. CAS uses these format strings to control the appearance of data in your reports. Simply stated, a format string is an instruction for displaying a number. The main format instructions are 'I' for integer and 'F' for decimal. The 'I' must be followed by a number defining the width of the display, while the 'F' must be followed by the width, a decimal, and then the number of decimal places to display. Both 'I' and 'F' may be modified with a 'C' to display commas.

*NOTE: When used with the makechar function, format strings are used to convert numeric fields to type text.*

CAS has a format string wizard that allows you to interactively construct a format string. This wizard can be accessed by pressing F3 anywhere a format string is required.

### Examples

#### Main format strings
The table below provides some examples of how the number 123456.789 would be displayed using various main format strings.

Format | Description | Displays as:
-- | -- | --
I9|Displays the number as an integer (whole number), rounding up the 6 before the decimal to 7|123457
CI9|Displays the number as an integer with proper comma placement|123,457
F10.3|Displays the number with three spaces after the decimal point|123456.789
CF16.2|Displays the number with proper comma placement and two places after the decimal point, rounding up the 8 to a 9|123,456.79

#### Additional 'option' modifiers
The table below provides examples of additional options you can use to modify the display of data values.

Format|Description|Displays as:
-- | -- | -- 
B|Displays a zero or a blank.|0
Z|Zero fills the display.|0000123457
Km|Scales numeric values. Moves the decimal 'm' places left, or 'm' places right if 'm' is negative.|12345.6789
K3|Example with K3 scaling.|123.456789

#### Text decoration prefixes and suffixes
The table below provides examples for using prefix and suffix decoration options to further define how data values are displayed.

Format | Description                                                                 
-- | --
M\<t>|Prefixes negative numbers with text in \<t> instead of the negative (-) sign
N\<t>|Suffixes negative numbers with the text in \<t>                             
P\<t>|Prefixes positive or zero numbers with the text in \<t>                     
Q\<t>|Suffixes positive or zero numbers with the text in \<t>                     

*The '\<t>' shown in the prefix and suffix format strings above are placeholders. When entering prefix or suffix decoration options, ensure that you replace the 't' with the text and/or symbols you want to use.*

The table below provides some examples using text decoration prefixes and suffixes.

Format String | Example                             
-- | --
Q\<%>F7.3|will display 7.1282 as: 7.128%      
P\<$>CF12.2|will display 14456.34 as: $14,456.34
M\<(>N\<)>F7.1|will display -5.6 as: (5.6)
