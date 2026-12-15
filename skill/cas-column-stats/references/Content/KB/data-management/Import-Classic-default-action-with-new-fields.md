# Import (Classic) default action with new fields
Import (Classic) object presents a popup query regarding how new fields should be handled. This occurs when the import file contains fields that are not found in the current layout.

*The setting only applies when running the script from a CAS session. Command Line automation will continue to produce an Invalid Layout error.*

![](../../images/import-classic-new-fields-popup.png)

An new Options parameter now gives the option to set the default behavior. 

![](../../images/import-classic-new-fields-option-default.png)

The new dropdown has three options, with `Query` being the default.

Option|Description
--|--
Query|Show popup with option buttons
Yes|Add new fields
No|Do not add new fields

*When not running from a script, the Layout tab continues to be updated accordingly to the selected option or popup response. This can be changed by setting the `Lock Layout on Run` option.*

The scripting property `Import.ErrorOnUserInput` will function as expected as long as the default `Query` option is selected.
