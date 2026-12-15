# Population

The Population property is a RecordSet object containing records from which to sample.

### Syntax 
`Sampling.Population ← records`

### Argument
records - RecordSet

### Example
```
X ← Sampling.New ''   ⍝ Create New Sampling object
P ← RecordSet.New ''  ⍝ Create New RecordSet object
P.GetCurrentFile ''   ⍝ Use Current File
X.Population ← P
```
