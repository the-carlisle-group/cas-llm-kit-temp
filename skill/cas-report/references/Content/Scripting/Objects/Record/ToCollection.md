# ToCollection

Returns a Collection of CharString, Numeric and DateStamp objects.

### Example

```
RS ← CasSession.GetCurrentFile ''
R ← RS.GetRecord 0
COLL ← R.ToCollection ''
```
