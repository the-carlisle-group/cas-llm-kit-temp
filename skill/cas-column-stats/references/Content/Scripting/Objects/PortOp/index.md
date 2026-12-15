
# PortOp
The Portfolio Optimization Object (PortOp) is used to select an optimal portfolio of loans from a RecordSet.

The Optimize Method uses a termination algorithm, which is based on the Iterations property. The termination algorithm decides when the solution is near optimal, but will perform at least the minimum iterations and no more than the maximum iterations. The "solution" may or may not be feasible. If the Display property is set to any value greater than 0, the user may terminate the optimization manually with a sub-optimal solution. Since this is a heuristic algorithm, there is no guarantee that the optimal solution will be found. The result of the Optimize method is a Field object containing the selection field.

The Iterations property contains the minimum followed by the maximum number of iterations permitted by the termination algorithm. If Iterations is a single item, it is the minimum iterations.

The RecordSet property indicates the RecordSet containing the pool from which to optimize.

The InField property indicates the name of the Input Field in the RecordSet object used to select a starting point for the algorithm. If this is blank or not specified, PortOp will generate a starting point based on the Primary Objective.

The OutField property indicates the name of the Field object, which contains the selection data, created by this object.

The Objectives property is a table listing all the objectives and constraints required by the algorithm. It can be updated using the AddObjective or the AddConstraint method.

If the Lock property is set to 1, the data in the OutField Property will be flagged. This will prevent any selected records in the field named InField Property from being de-selected if the algorithm is re-run.

The Rejection property indicates the proportion of selected loans that will be de-selected on each iteration. It is expressed as a percentage.

The Temperature property indicates the initial Temperature parameter for the Simulated Annealing algorithm.

The StepSize property indicates how many iterations must take place before the reduction factor is applied. The reduction factor is indicates as a percentage in the Reduction property.

The Error property indicates the overall Error tolerance permitted.

The Display property indicates how many iterations must occur between displays of pool values for each objective/constraint. If Display is set to zero, the algorithm will run in batch mode using the Iterations property and the termination algorithm without user intervention. Default is 10.

### Example

```
RS ← RecordSet.New ''
RS.GetCurrentFile ''
PO ← PortOp.New RS
PO.InField ← ''
PO.OutField ← 'OPT'
PO.Lock ← 0
PO.Iterations ← 100 50000
PO.Display ← 0
PO.StepSize ← 5
PO.InField ← ''
PO.AddObjective 'TOTAL' 'total CURBAL = $50,000,000 +/- 2%'
PO.AddConstraint 'WAC' 'wa RATE CURBAL > 9.25%'
PO.AddConstraint 'LTV' 'wa LTV CURBAL < 80.00%'
PO.AddObjective 'VAPCT' 'pct CURBAL (STATE in ''VA'') << 75'
PO.AddObjective 'COUNT' 'count LOANID >> 100'
F ← PO.Optimize RS
RS.AddField F
RS1 ← RS.Select 'OPT' ''
RS1.Show ''
```
