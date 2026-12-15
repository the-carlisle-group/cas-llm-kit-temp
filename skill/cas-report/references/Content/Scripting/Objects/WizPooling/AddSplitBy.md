# AddSplitBy

Adds a menu item to the popup menu in the wizard pooling screen for pre-defined pooling on a particular field.

The argument is composed of 4 items:

[1] Menu Caption 		CharString

[2] Field Name		CharString

[3] Range 			CharString

[4] Included Boundary	CharString

For example:

P.AddSplitBy 'Coupon' 'RATE' '3 to 15 by .5' 'Upper'
For Text fields, the 3rd and 4th arguments may be empty:
