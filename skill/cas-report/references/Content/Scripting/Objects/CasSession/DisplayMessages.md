
# DisplayMessages
Default Calculation Sets to "Continue All".

We recommend the method is set before running a Calculation Set, as other objects may reset the flag internally.

### Syntax
`CasSession.DisplayMessages continue`

### Arguments
continue - Boolean

> 1 = Continue all
> 0 = Don't continue all

### Result
N/A

### Example

```
CALL ← Boolean.New 1
CasSession.DisplayMessages CALL
RS ← CasSession.GetCurrentFile ''
ITEM ← RS.GetItem '\CAS Items\Calculation Set\Funding Numbers'
RS.RunCalcs ITEM
```
