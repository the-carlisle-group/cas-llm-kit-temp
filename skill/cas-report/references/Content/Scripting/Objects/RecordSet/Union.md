# Union
The method returns a RecordSet composed of all the records in the current RecordSet, as well as the records in another RecordSet that are not found in the calling RecordSet. The comparison is based on the Key property of each RecordSet.

#### Syntax
`RecordSet.Union data`

# Argument
data - RecordSet

# Example
```
rs1 ← CasSession.GetCurrentFile ''
rs1.Key ← 'LOANID'
rs2 ← CasSession.GetFile 'c:\temp\file2.cas'
rs2.Key ← 'LOANID'
rs3 ← rs1.Union rs2
rs3.Show ''
```
