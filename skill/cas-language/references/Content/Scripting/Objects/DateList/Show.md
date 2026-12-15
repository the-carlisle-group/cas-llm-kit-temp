# Show

The Show method displays the DateList object in a modal form. When running a script, the Show method will pause execution of the script until the form is closed by the user.

### Syntax
`DateList.Show title`

### Argument
title - CharString (optional window title)

### Result
N/A

### Example

```
DL ← DateList.New 20250101 20250102 20250103
DL.Show 'Date List Example'
```
