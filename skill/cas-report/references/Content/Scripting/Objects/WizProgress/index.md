# WizProgress
Provides an intermediate page that gives feedback to the user for potentially lengthy processes.

The End method, activates the Back, Next and Cancel buttons, and prepares the wizard for another regular page.

### Example

```
P ← WizProgress.New W
P.Subtitle ← 'This is the Progress object'
P.Messages ← 1
P.Run '' 

⍝⍝⍝⍝⍝ Download some records ⍝⍝⍝⍝⍝
P.AddMessage 'Downloading records...'

⍝⍝⍝⍝⍝ Do some calculations ⍝⍝⍝⍝⍝
P.AddMessage 'Calculating results...'

P.End ''
```
