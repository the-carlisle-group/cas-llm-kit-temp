# Open

When applied to a RecordSet, the Open method instantiates the data in a CAS file into the RecordSet. Any existing data in the RecordSet is overwritten.

### Example

```
	R ← RecordSet.New '' 
R.Open 'C:\Ports\casfile.cas'
```

Note that the above two lines is equivalent to the one-liner:

### Example

```
	R ← CasSession.GetFile 'C:\Ports\casfile.cas'
```
