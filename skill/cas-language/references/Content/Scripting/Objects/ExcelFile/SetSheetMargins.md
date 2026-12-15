# SetSheetMargins

Set sheet margins.

### Syntax
`ExcelFile.SetSheetMargins marginsDefinition`

### Arguments
marginsDefinition - CharString

>A comma-separated name/value list of margins. Valid names are Top, Left, Bottom, Right, Header, and Footer. Example: 'Top=.5,Right=.25,Left=1.25'.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
XL.SetSheetMargins 'Top=.5,Right=.25,Left=1.25,Bottom=1,Header=.5,Footer=.3'
```
