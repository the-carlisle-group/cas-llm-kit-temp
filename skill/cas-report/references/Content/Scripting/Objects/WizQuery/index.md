# WizQuery
Present a wizard with two radio buttons. 

I.e. Yes/No option
 The NoCaption property specifies the caption of the No button, which defaults to "No".

The UserInput.Yes and UserInput.No properties are 0 or 1, depending on which button the user has selected.

### Example

```
W←Wizard.New ''
W.Start ''
WQ←WizQuery.New W
WQ.Title←'Make a choice...'
WQ.Subtitle←'Make a selection...'
WQ.NoCaption←'Exit'
WQ.YesCaption 'Continue'
WQ.Run ''
Yes←Boolean.New WQ.UserInput.Yes
No←Boolean.New WQ.UserInput.No
Yes.Show 'Yes'
No.Show 'No'
W.End ''
```
