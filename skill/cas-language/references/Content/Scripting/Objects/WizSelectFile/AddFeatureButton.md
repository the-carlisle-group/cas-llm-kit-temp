# AddFeatureButton

TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed. The wizard page object is automatically provided as an argument to the script, and additional arguments may be passed as well.

The method takes 3 items as its argument. The first item is the button caption, the second item is the script, and the third item is any additional arguments to the script. For example, where P is a wizard page:

P.AddFeatureButton 'Press me...' (R.GetItem '\Script') ''
In this case, no addition arguments are specified, so the call-back script will have only one argument, which is the wizard page P. We can specify additional arguments:

P.AddFeatureButton 'Press me...' (R.GetItem '\Script') (A B)
In this case, objects A and B will be provided to the call-back script in addition to P.
