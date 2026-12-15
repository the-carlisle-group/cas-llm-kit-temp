# End
The (required) End method closes the Wizard.

### Syntax
`Wizard.End emptyString`

### Argument
emptyString

### Result
N/A

### Example

```
W←Wizard.New ''
W.Title←CharString.New 'My Title'
W.Start ''
WI←WizInfo.New W
WI.AddInfo CharString.New 'Info goes here...'
WI.Run ''
W.End ''
```
