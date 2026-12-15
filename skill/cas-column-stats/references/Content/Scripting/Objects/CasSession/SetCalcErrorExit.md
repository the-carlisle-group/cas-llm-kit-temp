
# SetCalcErrorExit
Specifies if the script should stop running on calculation errors. There will be no errors. 

Care should be taken to verify all required fields were created.

### Syntax
`CasSession.SetCalcErrorExit exit`

### Arguments
exit - Boolean

### Result
N/A

### Example

```
B ← Boolean.New 1
CasSession.SetCalcErrorExit B
```
