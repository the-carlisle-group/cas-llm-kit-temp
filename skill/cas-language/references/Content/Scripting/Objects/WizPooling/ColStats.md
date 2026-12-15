# ColStats

The ColsStats property specifies a Column Statistics item from a CAS file or RecordSet.

It may be specified as a string, in which case the Column Statistics item is assumed to be in the RecordSet associated with the corresponding object:

E.ColStats ← '\Column Statistics\Sample'
Or as a the result of the RecordSet.GetItem method:

E.ColStats ← RS.GetItem '\Column Statistics\Sample'
