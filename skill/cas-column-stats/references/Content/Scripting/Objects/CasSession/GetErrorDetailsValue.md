
# GetErrorDetailsValue
Get error details.

### Syntax
`CasSession.GetErrorDetailsValue emptyString`

### Arguments
emptyString

### Result
CharString

Error details as a JSON CharString

### Example

```
 :Trap 0
     CasSession.ThrowException2 '...Error goes here...' 803
 :Else
     SL←CasSession.GetErrorDetailsValue ''
     SL.Show ''
 :EndTrap
```
