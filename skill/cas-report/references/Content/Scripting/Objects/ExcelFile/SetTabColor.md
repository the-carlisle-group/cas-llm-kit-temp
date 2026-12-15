# SetTabColor
Set Tab color of the current sheet. Tab color is defined by a hex string.

### Syntax
`ExcelFile.SetTabColor color`

### Argument
color - CharString

### Result
N/A

### Example

```
XL ← ExcelFile.New ''  
XL.SetTabColor '#ff0000'        ⍝ Red
XL.SetTabColor '#008000'        ⍝ Green
XL.SetTabColor '#0000ff'        ⍝ Blue
```
