# RunReport

<b><font size="3">This method has been superceeded by RunCASReport.</font></b><br/><br/><br/>

This method runs a CAS report on the data in a RecordSet. The result of RunReport is a Report object.

The argument to RunReport may either be the type and name of a CAS Report item that resides in the RecordSet, or a CAS Report item retrieved using the GetItem method.

For example, to run the Data List report 'Daily Funding' from the RecordSet Loans on the records in Loans:

### Example

```
Rep ← Loans.RunReport 'Data List' 'Daily Funding'
```

And to run the report from the RecordSet Loans on the records in a different RecordSet, say, Funded:

### Example

```
R ← Loans.GetItem '\Daily Funding'
Rep ← Funded.RunReport R
```

Current supported report types include: Frequency, Table Report, Data List, Partition Summary, Multilevel Pooling, and Summary Edit

Important:

Note that a CAS report may be sensitive to global settings in the RecordSet. For example, a Frequency report may refer to a Column Statistics item or a Page Layout item, and may also reference global selection criteria. All global references are evaluated in the RecordSet in which the report is run, not in the RecordSet from which the report was extracted. For example, if we extract the report "Daily Funding" from the Loans RecordSet and run it in the Funded RecordSet:

### Example

```
R ← Loans.GetItem '\Daily Funding'
Rep ← Funded.RunReport R
```

Then the PageLayout specified in the report definition will be searched for in the RecordSet Funded, not the RecordSet Loans. Similarly, if Daily Funding is toggled to refer to the global selection criteria, it will run under the global selection criteria under Funded, not under Loans.

<b>Note* The report will attempt to evaluate any local Selection Criteria that is set in the report properties. Please remove any Selection settings and make sure your RercodSet has only the required data. </b>
