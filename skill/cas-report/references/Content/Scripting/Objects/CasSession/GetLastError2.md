
# GetLastError2
Get error and line of code that caused the error.

### Syntax
`CasSession.GetLastError2 emptyString`

### Arguments
emptyString

### Result
StringList

>Index|Description
>--|--
>0|Error Message
>1|Error Code

### Example

```
:Trap 0
  CasSession.ThrowException '...Error goes here...'
:Else
  SL ← CasSession.GetLastError2 ''
:EndTrap
```
