# DateFormatCode
Specify format for date range bucket labels. By default, date format is set to 0.  

Code number|Result
 -- |  --
0|Default
1|3/4
2|3/4/95
3|3/95
4|4-Mar
5|4-Mar-95
6|04-Mar-95
7|Mar-95
8|March-95
9|March 4, 1995
10|03/04/1995
11|03/04/95
12|March 1995
13|1995 March
14|04/03/1995
15|04/03/95
16|1995/03/04
17|95/03
18|04-Mar-1995
19|serial
20|1995-03
21|G\<ZZZZ-ZZ-Z9\>

### Syntax
`Range.DateFormatCode ← codeNumber`

### Argument
codeNumber - Numeric

### Example

```
cs ← CasSession.GetCurrentFile ''
df ← CS.GetField 'MTDATE'
r ← Range.New ''
r.Field ← df
r.LowerLimit ← 20250101
r.UpperLimit ← 20501231
r.Increment ← 'Quarter'
r.DateFormatCode ← 8 
r.ApplyRange ''
```
