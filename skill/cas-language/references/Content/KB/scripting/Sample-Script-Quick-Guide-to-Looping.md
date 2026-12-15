# Sample Script - Quick Guide to Looping

CAS Scripting has basic "For" looping functionality.

## Basic Loop Example

The example below shows how to generate an index and run a basic "For" loop.

```apl
⍝ Generate index to use in the loop.
num←Numeric.New 3
loopIndex←num.GenerateIndices 0

⍝ Start loop and show current index of loop.
:For I :In loopIndex
    I.Show''
:EndFor
```

## Breaking Out of a Loop Early

It is possible to leave a loop early by using the ":Leave" statement. Below is an example on breaking out of a loop if an "If" condition is met.

```apl
⍝ Generate index to use in the loop.
num←Numeric.New 10
loopIndex←num.GenerateIndices 0

⍝ Start loop and show current index of loop.
:For I :In loopIndex
    I.Show''
    :If I.Eq 3
        :Leave
    :EndIf
:EndFor
```

This will loop from 0 to 2 and then exit when the index equals 3.
