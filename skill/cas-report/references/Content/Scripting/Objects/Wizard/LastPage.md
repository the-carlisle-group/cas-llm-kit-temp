# LastPage
The method is used to indicate that the following page will be the last page of the wizard. It argument controls the actions and captions of the Back, Next and Cancel buttons.

**Wizard.End must be inlcuded for the LastPage to function properly.**

### Syntax
`Wizard.LastPage action`

### Argument
action - CharString

bool - Constanst

>Value|Description
>--|--
>''|The caption of the Next button is set to Close, and the Cancel button is removed.
>Finish|The caption of the Next button is set to Finish.
>NoBack|The Back button is de-activated, the caption of the Next button is set to Finish, and the Cancel button is removed.
>Close|The behavior is the same as 'NoBack', but the caption of the Next button is set to Close.
>Repeat|The Back button is de-activated, the caption of the Next button is set to 'Repeat', and the caption of the Cancel button is set to Close. Cicking the Repeat (Next) button results in restarting the wizard from the beginning.

### Result
N/A

### Example

```
W←Wizard.New ''
W.Title←CharString.New 'My Title'
W.Start ''
W.LastPage 'Close'
WI←WizInfo.New W
WI.AddInfo CharString.New 'Info goes here...'
WI.Run ''
W.End ''
```
