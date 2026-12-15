
# WizGetInputs

Gathers user input.

Possible input field types include Edit, EditBox, CheckBox, RadioButton, DatePicker, Blank, Combo, FileName, and DropCombo. The second argument of the AddInput method defines the User Property associated with the input field. For example, a script that calls AddInput with field names FirstName, LastName, PhoneNumber, and DateOfBirth creates these user properties:

### Example

```
A.UserInput.FirstName
A.UserInput.LastName
A.UserInput.PhoneNumber
A.UserInput.DateOfBirth
```

User properties may also be accessed using the Get and Set methods.

The Blank type adds spacing between the items on the WizGetInputs page.

The Combo and DropCombo types require an addition parameter that defines the items available for selection. For example:

### Example

```
A.AddInput 'Combo' 'Title' 'Title:' 'Dr,Mr.,Mrs.,Ms'
```

The list items may be specified as a comma delimited string, a string object, a string collection, or a field object of type text.

In addition, the Combo type allows the list items to be specified as a RecordSet containing two text columns. In this case the first column is displayed in the drop down list, and two user properties are instantiated after selection. The second user property is suffixed with '_Code'. For example if RS is record set contain two columns, and:

### Example

```
A.AddInput 'Combo' 'PropType' 'Property Type:' RS
```

Then the two properties

### Example

```
A.UserInput.PropType
A.UserInput.PropType_Code
```

are instantiated after an item is selected.

The DropCombo allows the user to edit the selection.

### Example: DatePicker with default value

```
⍝ Create a DateStamp object for March 22, 2026
dflt←DateStamp.New 20260322

⍝ Create a new Wizard instance
W←Wizard.New''

⍝ Start the wizard
W.Start''

⍝ Create a WizGetInputs object linked to the wizard
WGI←WizGetInputs.New W

⍝ Add a date picker input labeled "Date of birth"
WGI.AddInput'DatePicker' 'DateOfBirth' 'Date of birth:'

⍝ Set the default value for the date picker
WGI.UserInput.DateOfBirth ← dflt.Value

⍝ Display the input dialog to the user
WGI.Run''

⍝ Retrieve the value entered for DateOfBirth
dob←WGI.GetInputValue'DateOfBirth'

⍝ End the wizard session
W.End''

⍝ Show the selected date
dob.Show''
```
