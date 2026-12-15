# TextType
Set type of text to be displayed.

| Type | Description | Formatting |
| ---- | ----------- | ---------- |
| Text | Plain Text  | No         |
| JSON | JSON Data   | Yes        |


### Syntax
`CharString.TextType value`

### Arguments
value - CharString

### Result
N/A

### Example

```
t ← CharString.New '[1,2,3,4]' 
t.TextType ← 'JSON' 
t.Show ''
```
