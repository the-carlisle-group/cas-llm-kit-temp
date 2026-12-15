# CAS expressions now support inline anonymous functions.

Anonymous functions are inline subfunctions that can perform more complex calculations with simplified syntax.  

They are defined using curly braces and must have at least the right argument set. An optional left argument is supported. Right arguments are represented by the lowercase "z" and left argument by a lowercase "a".

### Example 
```
{if (validzip z STATE)z 'Invalid' }makezip ZIP
```

vs

```
if (validzip (makezip ZIP) STATE)(makezip ZIP) 'Invalid' 
```

Anonymous functions allow for reusing of values calculated outside of their internal scope. This enhances performance lessens memory requirements and simplifies syntax where repeated calculated values need to be used in the same expression.

Using left and right arguments is beneficial for more complex situations

```
600000 {if (z gt a) 0 a}(getlimitsjumbo ZIP UNITS)
```

You can reuse the out values as many times as required without needing to retype or recalculate the input.
