# ThrowException2
Throw an Exception with a custom message and error number. Custom error numbers allowed between 801 - 900.

Exceptions are handled by the :Trap handler.

### Syntax
`CasSession.ThrowException2 errorMessage errorCode`

### Arguments
errorMessage - CharString

errorCode    - Numeric 

### Result
N/A

### Example

```
:Trap 0

  M ← CharString.New 'Some error...'
  CasSession.ThrowException2 M 802

:Case 801

  CasSession.MessageBox 'Error 801 occurred.'
  SL ← CasSession.GetLastError2 ''
  SL.Show ''

:Case 802

  CasSession.MessageBox 'Error 802 occurred.'
  SL ← CasSession.GetLastError2 ''
  SL.Show ''

:Case 803

  CasSession.MessageBox 'Error 803 occurred.'
  SL ← CasSession.GetLastError2 ''
  SL.Show ''

:Else

  CasSession.MessageBox 'Unexpected Error'
  SL ← CasSession.GetLastError2 ''
  SL.Show ''

:EndTrap
```
