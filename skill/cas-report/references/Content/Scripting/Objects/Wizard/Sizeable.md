# Sizeable
Specifies whether or not the Wizard is resizable by the user. 

### Syntax
`Wizard.Sizeable ← bool`

### Argument
bool - Constanst

>Value|Description
>--|--
>0|False
>1|True

### Result
N/A

### Example

```
W←Wizard.New ''
W.Sizeable ← 1
W.Title←CharString.New 'My Title'
W.Start ''
WI←WizInfo.New W
WI.AddInfo CharString.New 'Info goes here...'
WI.Run ''
W.End ''
```
