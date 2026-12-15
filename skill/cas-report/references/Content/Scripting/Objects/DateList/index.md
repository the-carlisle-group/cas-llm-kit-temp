
# DateList

Manages a list of dates.

This object is used to manage a list of dates. Dates are stored internally as integers in YYYYMMDD format.

### Example

```
Holidays ← DateList.New 20250101 20250704 20251225
```

An empty list can be created by passing in '' as the argument to New.

### Example

```
DL ← DateList.New ''
DL.Add 20250101
DL.Add 20250704
```
