# Text
Set text value.

### Syntax
`WizTextBox.Text ← text`

### Argument
text - CharString

### Example

```
  text ← CharString.New 'my text goes here...' 
  W←Wizard.New ''  
  W.Start ''  
  WT ← WizTextBox.New W  
  WT.MaxLength ← Numeric.New 10  
  WT.Text ← text 
  WT.Run ''  
  W.End ''
```
