# Calculation Tables vs Embedded "if" Statement
The "if" statement in CAS is an If..Then.. Else.. expression.  It takes 3 arguments.  If a "condition" (Selection Statement and first argument) is true, use the "Then" result (second argument), otherwise, use the "Else" result (third argument).  A simple example is as follows:

```
if (RATETYPE in 'A')('ARM Loans')('Fixed Rate Loans')
```

In the cases where you want two or more results, you can embed if statements within the "Then" or "Else" clauses.  This can get confusing to write and it is also hard for a coworker to read.

Here is an example of an embedded "If" statement:

```
if (RATETYPE in 'A')('ARM - ' cat INDEX)(if (ORIGTERM le 120)('FRM10YR')(if(ORIGTERM le 180)('FRM15YR')(if(ORIGTERM le 240)('FRM20YR')(if (ORIGTERM le 300)('FRM25YR')(if (ORIGTERM le 360)('FRM30YR')('FRMOther'))))))
```

A much simpler tool is the CAS Calculation Table. This is located under System Folders, Calculation Tables.

![](../../images/calcvsif-2022-09-08-08-18-19.png)

Open this item and use the grid to input statements and expressions or values. The Calculation Table works from the top down, so records are given the result of the highest line they fall under. 

![](../../images/calcvsif-2022-09-08-08-18-52.png)

To execute this Calculation table, go to a CAS Calculation Set and use the syntax:

![](../../images/calcvsif-2022-09-08-08-19-20.png)
