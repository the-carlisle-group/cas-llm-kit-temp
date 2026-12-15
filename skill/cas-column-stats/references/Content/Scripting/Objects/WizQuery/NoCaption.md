# NoCaption
Specifies caption of the No button, which defaults to "No".

### Syntax
`WizQuery.NoCaption ← text`

### Argument
text - CharString

### Example

```
WQ←WizQuery.New W
WQ.Title←'Make a choice...'
WQ.Subtitle←'Make a selection...'
WQ.NoCaption←'Exit'
WQ.YesCaption ← CharString.New 'Continue'
```
