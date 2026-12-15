# Messages
The Messages property specifies whether or not messages are displayed. It defaults to 1.

### Syntax
`WizProgress.Messages show`

### Arguments
show - Boolean

Value|Description
--|--
0|False
1|True

### Result
N/A

### Example

```
P ← WizProgress.New W
P.Messages ← 0
P.Image ← 'Download'
P.Run ''
P.AddMessage 'Downloading Records'
```
