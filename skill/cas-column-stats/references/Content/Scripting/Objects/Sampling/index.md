
# Sampling

Allows the user to perform statistically valid sampling from a record set.

The Population property is a RecordSet object from which to sample. PopulationSize and SampleSize are read only properties that represent the number of records in the Population and Sample RecordSets respectively. The SelectionField Property is a FieldObject, which can be inserted into the Population RecordSet indicating which records are in the Sample RecordSet.

The Confidence, Error and Proportion properties are used in determining the sample size when it is not specified explicitly.

To set up the Sampling object you must first link it to a RecordSet through the Population property:

### Example
```
X ← Sampling.New ''     ⍝ Create New Sampling object
P ← RecordSet.New ''    ⍝ Create New RecordSet object
P.GetCurrentFile ''     ⍝ Use Current File
X.Population ← P        ⍝ Define Record Set as Population
X.Error ← 1             ⍝ Error Tolerance is 1%
S1 ← X.Random ''        ⍝ Calculate sample size
R ← P.GetItem '\Items\SampleList'
D ← S1.RunReport R      ⍝ Run Frequency Report
D.Show'                 ⍝ Display it
``` 
For more details see the documentation for the Random or RandomPct methods.
