# AddInput

field types include Edit, EditBox, CheckBox, RadioButton, DatePicker, Blank Combo, FileName, and DropCombo. The second argument of the AddInput method defines the User Property associated with the input field.

The AddInput method is used to add input items to the wizard page, and takes three arguments: the type of input field, the name of the input field, and a caption for the input field. For example, to create a page for gathering first name, last name and date of birth:

### Example

```
A ← WizGetInputs.New W
A.AddInput 'Edit' 'LastName' 'Last name:'
A.AddInput 'DatePicker' 'DateOfBirth' 'Date of birth:'
A.AddInput 'EditBox' 'EditBox1' 'EditBox'
A.AddInput 'Combo' 'Combo1' 'Combo' 'one,two,three'
A.AddInput 'Blank' 'BlankName1' ''
A.AddInput 'DropCombo' 'DropCombo1' 'DropCombo' 'one,two,three'
A.AddInput 'FileName' 'FN1' 'FileName:'
A.AddInput 'FolderName' 'FN2' 'FolderName:'
```
