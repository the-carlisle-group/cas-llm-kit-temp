# YesCaption
Specifies caption of the Yes button, which defaults to "Yes".

### Syntax
`WizQuery.YesCaption ← text`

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
