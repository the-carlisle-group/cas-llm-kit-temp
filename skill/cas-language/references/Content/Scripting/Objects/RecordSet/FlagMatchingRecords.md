# FlagMatchingRecords

General

For example, given two RecordSet objects X and Y, if:

Z ← X.FlagMatchingRecords Y
Then Z is a Field object, corresponding to X, that flags records of X found in Y. The default name of Z is 'MATCH'

Therefore:

Z ← X.FlagMatchingRecords Y
X.AddField Z
adds a field named 'MATCH' to RecordSet X.
