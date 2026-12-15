# Defaulting Values for Non-Existing Fields

The "default" user function can be used to create a field with default values. The default value will only be used if the field does *not* exist in your current CAS file.

## Examples

```
default 'NUMFIELD' 100
default 'DATEFIELD' 20130101
default 'TEXTFIELD' 'N/A'
```

These expressions will create fields with the specified default values only if those fields don't already exist in the current CAS file.
