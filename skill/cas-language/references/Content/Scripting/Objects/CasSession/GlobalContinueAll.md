# GlobalContinueAll
Setting the flag to 1 will stop CAS from displaying error messages for calculation errors and assume the ContinueAll option was selected. Caution should be taken that all necessary fields are created in the end result.

Replacement for DisplayMessages method and it should not be used once GlobalContinueAll is set.

*The WizSelectRecords object does not check the flag and will reset its global status. Please run "CasSession.GlobalContinueAll 1" after using the WizSelectRecords object to reset the global flag.*

### Syntax
`CasSession.GlobalContinueAll continue`

### Arguments
continue - Boolean

> 1 = Continue all
> 0 = Do not continue all

### Result
N/A

### Example

```
CasSession.GlobalContinueAll 1
```
