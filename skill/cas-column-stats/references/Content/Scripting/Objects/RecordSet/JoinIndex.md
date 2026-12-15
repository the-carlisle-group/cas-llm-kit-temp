# JoinIndex
Computes an index field that may be used to join information from two RecordSets.

Joining data is a two step process with this method. It is usually used in conjunction with the Index method of the Field object. Joins may be done in one step using the Join method, but with less control over how the data is combined.

Each RecordSet must have its Key property set in corresponding fashion key fields match in number and type. JoinIndex supports multiple key specifications. For example, given Record Sets P and Q:

If a corresponding row is not found, the field is padded with blanks or zeros, depending on the data type.

Numeric fields are formatted prior to doing the lookup. The format string in the primary RecordSet (P in the above example) rules. Thus if, say, RATE has format string 'F7.3' in P, and 'F7.5' in Q, then the rate will be rounded to 3 decimal places for the purpose of finding matches.

See also methods RecordSet.Join and RecordSet.JoinInPlace.

### Example

```
P.Key ← 'PROGRAM,OCCSTAT,RATE'
Q.Key ← 'LOANPROG,OCCSTAT,RATE'
F ← P.JoinIndex Q
F2 ← (Q.GetField 'PRICE').Index F
P.AddField F2
```
