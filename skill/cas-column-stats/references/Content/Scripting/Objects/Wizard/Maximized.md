# Maximized
The property specifies whether or not the Wizard is initially maximized when presented to the user.

### Syntax
`Wizard.Maximized ← bool`

### Argument
bool - Constant

>Value|Description
>--|--
>0|False
>1|True

### Result
N/A

### Example

```
W←Wizard.New ''
W.Maximized ← 1
W.Title←CharString.New 'My Title'
W.Start ''
WI←WizInfo.New W
WI.AddInfo CharString.New 'Info goes here...'
WI.Run ''
W.End ''
```
