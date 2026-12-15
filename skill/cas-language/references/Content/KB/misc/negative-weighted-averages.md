# Negative Weighted Averages
We are often asked about negative weighted averages and negative weight fields in CAS. Where the weight field is negative, the result you would get from a weighted average would be mathematically meaningless.
 
Take these examples of rates: *7.25, 7*
 
If each is weighted by *100*.

The weighted average rate would be *7.125*
 
If you then change the weight of the second number to *-50*, the weighted average becomes *7.5*, which is higher than both numbers.
 
You can use negative values for the first field (RATE). Also, you can use the *absval* function in CAS to convert negative weights to positive weights if that makes sense based on your data set.
