# RunCalcTable

This method execute a Calculation Table, and returns a Field object.

The argument may be a Calculation Table item or a two column RecordSet. The Calculation Table item may be specified as a CharString, in which case it is assumed to be in the instance of the RecordSet in which the method is being executed. If a RecordSet object is used, the first column has the selection statements and the second column has the expression that calculates the results.

### Example

```
F ← R.RunCalcTable '\System Folders\Calculation Sets\My Set'
```

Or as a the result of the GetItem method from some other record set (RS in this case):

### Example

```
F ← R.RunCalcTable RS.GetItem '\System Folders\Calculation Sets\My Set'
```

The result is Field object, which may be added back into the RecordSet using the AddField method:

### Example

```
	R.AddField 'FIELDNAME' F
```

<b>Note* The method converts the second column of the RecordSet object into a text field, if not alredy text, using the CAS "makechar" user function. Numeric precision should be tested to ensure decimal precision is not lost. </b>
