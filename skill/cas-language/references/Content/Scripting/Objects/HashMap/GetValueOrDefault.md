# GetValueOrDefault
Get the value for a key in the HashMap, or return a default value if the key does not exist. Returns a reference to the original object if the key exists.

### Syntax
`HashMap.GetValueOrDefault key defaultValue`

### Arguments
key - CharString

>The key to look up in the HashMap

defaultValue - Object

>The value to return if the key does not exist

### Result
Object

### Examples

**Get value with a default if key is missing**

```
KV ← HashMap.New ''
KV.Add 'First Name' (CharString.New 'John')
KV.Add 'Last Name' (CharString.New 'Smith')
KV.Add 'Age' (Numeric.New 21)

⍝ Get existing key - returns stored value
KeyAge ← CharString.New 'Age'
DefaultAge ← Numeric.New 0
Age ← KV.GetValueOrDefault KeyAge DefaultAge
Age.Show ''   ⍝ Shows 21

⍝ Get non-existent key - returns default
KeyMiddle ← CharString.New 'Middle Name'
DefaultMiddle ← CharString.New 'Unknown'
Middle ← KV.GetValueOrDefault KeyMiddle DefaultMiddle
Middle.Show ''   ⍝ Shows 'Unknown'
```

**Use GetValueOrDefault to avoid error checking**

```
Config ← HashMap.New ''
Config.Add 'MaxRetries' (Numeric.New 5)
Config.Add 'TimeoutSeconds' (Numeric.New 30)

⍝ Get optional config value with safe default
Key ← CharString.New 'LogLevel'
Default ← CharString.New 'INFO'
LogLevel ← Config.GetValueOrDefault Key Default
⍝ Returns 'INFO' since LogLevel key doesn't exist (no error signals)
```

**Compare with GetValue method**

GetValueOrDefault provides a simpler approach without error handling:
```
⍝ Using GetValueOrDefault - no error trap needed
Key ← CharString.New 'MissingKey'
DefaultValue ← CharString.New 'Default'
Value ← KV.GetValueOrDefault Key DefaultValue

⍝ Using GetValue - requires error trap
:Trap 0
    Key ← CharString.New 'MissingKey'
    Value ← KV.GetValue Key
:Else
    DefaultValue ← CharString.New 'Default'
    Value ← DefaultValue
:EndTrap

⍝ Or using Exists to check first
Key ← CharString.New 'MissingKey'
DefaultValue ← CharString.New 'Default'
:If KV.Exists Key
    Value ← KV.GetValue Key
:Else
    Value ← DefaultValue
:EndIf
```
