
# GetErrorDetails
Get error details.

### Syntax
`CasSession.GetErrorDetails emptyString`

### Arguments
emptyString

### Result
HashMap

### Example

```
 :Trap 0
     CasSession.ThrowException2 '...Error goes here...' 803
 :Else
   SL ← CasSession.GetErrorDetails ''
   (SL.GetValue 'EM').Show ''
   (SL.GetValue 'EN').Show ''   
 :EndTrap
```
