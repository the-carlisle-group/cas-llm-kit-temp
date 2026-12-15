# Execute

The Execute method is used to execute CAS expressions on a RecordSet. The result may be a Numeric, CharString, or Field object, depending on the type of expression.

### Example

```
F ← R.Execute 'CURBAL times RATE div 100'
```

returns Field object F (The Field object does not have the "Name" property defined), while:

### Example

```
N ← R.Execute 'total CURBAL'
```

returns Numeric object N, and:

### Example

```
S ← R.Execute 'top 3 STATE CURBAL'
```

returns CharString object S.
