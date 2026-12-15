# ErrorCleanup
Method should be used anytime a ":Trap" block is initiated. Cleanup any progress bars and internal session states. This happens automatically when an error occurs outside of a ":Trap - :Else - :EndTrap" code block.

### Syntax
`CasSession.ErrorCleanup emptyString`

### Arguments
emptyString

### Result
N/A

### Example

```
Import.New ''

:Trap 0 
  
  Import.Execute ''

:Else

  CasSession.ErrorCleanup ''
  CasSession.MessageBox 'Some Error!'

:EndTrap
```
