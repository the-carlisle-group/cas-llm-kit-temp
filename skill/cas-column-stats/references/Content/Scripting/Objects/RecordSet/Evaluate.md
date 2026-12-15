# Evaluate

<b><font color="red">OBSOLETE: Please use RecordSet.Execute instead.</font></b>

The Evaluate method is used to execute CAS expressions on a RecordSet. The result may be a Number, String, or Field object, depending on the type of expression. For example:

F ← R.Evaluate 'CURBAL times RATE div 100'
returns field object F, while:

N ← R.Evaluate 'total CURBAL'
returns Number object N, and:

S ← R.Evaluate 'top 3 STATE CURBAL'
returns String object S.
