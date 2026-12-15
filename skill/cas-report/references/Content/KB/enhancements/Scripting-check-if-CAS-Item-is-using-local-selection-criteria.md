# Scripting check if CAS Item is using local selection criteria.

CasItems.IsLocalSelectionCriteria returns a Boolean indicating if the CAS item selection criteria is set to Local.  New items and items with Global selection criteria will return 0 (false).

### Example

 ```
 cs←CasSession.GetCurrentFile'' 
 item←cs.GetItem'\CAS Items\Table Report\Wide Sample' 
 b←CasItems.IsLocalSelectionCriteria item 
 ```
