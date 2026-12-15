# MaxLength
Set maximum number of characters accepted.

### Syntax
`WizTextBox.MaxLength ← size`

### Argument
size - Numeric

### Example

```
  W←Wizard.New ''
  W.Start ''
  WT ← WizTextBox.New W
  WT.MaxLength ← Numeric.New 10
  WT.UserInput.Text ← 'My text goes here...'
  WT.Run ''
  W.End ''
```
