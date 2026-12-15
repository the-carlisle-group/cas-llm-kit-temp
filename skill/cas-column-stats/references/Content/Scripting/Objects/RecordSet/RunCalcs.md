# RunCalcs
This method is used to run a CAS Calculation Set on the current RecordSet.

The input is either a CasItem or a RecordSet that represents a Calculation Set. The RecordSet must contain the following fields:

| Field Name | Data Type | Description |
|------------|-----------|-------------|
| ONOFF | Numeric | Enable/disable flag (1 = on, 0 = off) |
| FIELD | Text | Field name  |
| EXP | Text | CAS expression |
| FMT | Text | Format string |
| TYPE | Text | Field type |
| COMMENT | Text | Comment |

*Caution:* Any error in the Calculation Set will cease further execution.

### Syntax
`RecordSet.RunCalcs item`

### Argument
item - CasItem|RecordSet

- Object resulting from CasItems.GetItem.
- RecordSet representing a Calculation Set with the required structure.


### Examples

**Using a CAS Item**
```
R ← CasSession.GetCurrentFile ''
C ← R.GetItem '\CAS Items\Calculation Set\FundingNumbers'
R.RunCalcs C
```

**Using a RecordSet**
```

⍝ Run calculations
R ← CasSession.GetCurrentFile ''
R.RunCalcs CS
```
