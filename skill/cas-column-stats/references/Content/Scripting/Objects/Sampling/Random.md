# Random

This method is used to generate a random sample of records from a Population RecordSet.

The Random method sets the PopulationSize, SampleSize, and SelectionField properties. The PopulationSize is the number of records in the Population RecordSet; the SampleSize is the number of records in the Sample RecordSet; the SelectionField is a Boolean Field object corresponding to the Population RecordSet where 1 corresponds to each record selected.

The method takes an empty string, one or two arguments. 

### Syntax
`Sampling.Random emptyString`

`Sampling.Random sampleSize`

`Sampling.Random tarket Weight`

### Arguments
emptyString
  > Calculalte a sample size

sampleSize - Numeric constant
  > If positive integer, use as a sample size. If 0, calculate a sample size.

target - Numeric constant
  > A numeric value, typically a dollar amount.

Weight - CharString
  > An existing field name in the Population RecordSet used for weighting the target value.

### Result
RecordSet

### Example

To Sample 5 records (without replacement)
```
S1 ← X.Random 5                   ⍝ One argument
```

To sample $500,000 of loans based on Current Balance
```
S2 ← X.Random 500000 'CURBAL'     ⍝ Two arguments
```

To determine sample size give confidence level, proportion and maximum error
```

X.Confidence ← 95                 ⍝ Confidence Level is 95%
X.Error ← 1                       ⍝ Error Tolerance is 1%
X.Proportion ← 1                  ⍝ Maximum Proportion is 1%
S3 ← X.Random ''                  ⍝ No Argument = calculate Sample size
```
The Error, Confidence and Proportion properties are used in conjunction with the Random method when the sample size is to be calculated.

The Error property is a number expressed as a percentage indicating the maximum allowable error.

The Confidence property is a number between 0 and 100 indicating the confidence level expressed as a percentage for calculating the sample size. The default is 95%.

The Proportion property represents the maximum proportion of errors expressed as a percentage. Default value is 50%.

The Confidence, Error and Proportion properties are used in determining the sample size when it is not specified explicitly.
