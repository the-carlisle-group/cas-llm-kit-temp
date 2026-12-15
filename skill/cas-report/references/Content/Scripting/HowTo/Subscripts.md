
# Subscripts

A subscript lets a script run another script, pass arguments to it, and optionally receive results back.

This guide focuses on the standard subscript flow:

- Use `RecordSet.GetItem` to get the script item.
- Use `Shell.ExecuteScript` to run the subscript and pass input arguments.
- Use `Shell.GetScriptArgument` inside the subscript to read arguments.
- Use `Shell.SetScriptResult` inside the subscript to return output.

## Core Pattern

Parent script:

```
currentFile ← CasSession.GetCurrentFile ''
subscriptItem ← currentFile.GetItem '\Scripts\SecondScript'

inputRecordSet ← CasSession.GetCurrentSelection ''
result ← Shell.ExecuteScript subscriptItem inputRecordSet
resultText ← CharString.New cseval 'Subscript returned: {result}'
resultText.Show ''
```

Subscript:

```
arg0 ← Shell.GetScriptArgument 0

resultText ← CharString.New 'Subscript completed'
Shell.SetScriptResult resultText
```

## Passing Multiple Arguments

Use a parenthesized group when passing multiple values.

Parent script:

```
currentFile ← CasSession.GetCurrentFile ''
subscriptItem ← currentFile.GetItem '\Scripts\SecondScript'

fileRs ← CasSession.GetCurrentFile ''
selectionRs ← CasSession.GetCurrentSelection ''

outValue ← Shell.ExecuteScript subscriptItem (fileRs selectionRs)
```

Subscript:

```
arg0 ← Shell.GetScriptArgument 0
arg1 ← Shell.GetScriptArgument 1

summary ← CharString.New 'Received 2 arguments'
Shell.SetScriptResult summary
```

## Comprehensive Example: Two Strings and One Date

This example passes two CharString values and one DateStamp value to a subscript.

Parent script:

```
currentFile ← CasSession.GetCurrentFile ''
subscriptItem ← currentFile.GetItem '\Scripts\BuildMessage'

firstName ← CharString.New 'Alex'
lastName ← CharString.New 'Morgan'
asOfDate ← DateStamp.New 20260911

resultMessage ← Shell.ExecuteScript subscriptItem (firstName lastName asOfDate)
displayText ← CharString.New cseval 'Subscript returned: {resultMessage}'
displayText.Show ''
```

Subscript:

```
firstName ← Shell.GetScriptArgument 0
lastName ← Shell.GetScriptArgument 1
asOfDate ← Shell.GetScriptArgument 2

fullName ← firstName.Cat CharString.New ' '
fullName ← fullName.Cat lastName

dateText ← asOfDate.ToString ''
message ← CharString.New 'Processing '
message ← message.Cat fullName
message ← message.Cat CharString.New ' for date '
message ← message.Cat dateText

Shell.SetScriptResult message
```

Results are optional. If you do not need a return value, run the subscript without assigning the call in the parent script and do not call `Shell.SetScriptResult` in the subscript.

Input values are also optional, but `Shell.ExecuteScript` still requires one payload object. If you do not need to pass specific values, use a dummy payload such as `Numeric.New 0` or an empty `Collection`.

## Preferred Pattern for New Scripts

For new script patterns, prefer passing a single `HashMap`, `Collection`, or typed list object instead of many positional arguments.

Reason: this creates a stable script interface over time. Adding new values to a container does not force index changes in existing `Shell.GetScriptArgument` calls, so parent and subscript code are less likely to break as requirements grow.

Example using `HashMap`:

Parent script:

```
currentFile ← CasSession.GetCurrentFile ''
subscriptItem ← currentFile.GetItem '\Scripts\BuildMessage'

payload ← HashMap.New ''
payload.Add 'FirstName' (CharString.New 'Alex')
payload.Add 'LastName' (CharString.New 'Morgan')
payload.Add 'AsOfDate' (DateStamp.New 20260911)

resultMessage ← Shell.ExecuteScript subscriptItem payload
displayText ← CharString.New cseval 'Subscript returned: {resultMessage}'
displayText.Show ''

updatedFirstName ← payload.GetValue 'FirstName'
refText ← CharString.New cseval 'Parent sees updated FirstName: {updatedFirstName}'
refText.Show ''
```

Subscript:

```
payload ← Shell.GetScriptArgument 0
firstName ← payload.GetValue 'FirstName'
lastName ← payload.GetValue 'LastName'
asOfDate ← payload.GetValue 'AsOfDate'

payload.SetValue 'FirstName' (CharString.New 'Alexander')

message ← CharString.New cseval 'Processing {firstName} {lastName} for date {asOfDate}.'
Shell.SetScriptResult message
```

In this example, the subscript updates `FirstName` in `payload`, and the parent reads the updated value after `Shell.ExecuteScript` returns. This shows pass-by-reference behavior.

## Argument Indexes

- `Shell.GetScriptArgument 0` returns the first argument.
- `Shell.GetScriptArgument 1` returns the second argument.
- Continue with `2`, `3`, and so on for additional arguments.

## Returning Results

- If the subscript calls `Shell.SetScriptResult`, `Shell.ExecuteScript` returns that value.
- The returned value can be a single object or a collection of objects.
- If no result is set, `Shell.ExecuteScript` returns an empty Collection.

## Troubleshooting

- If script lookup fails, verify the path passed to `RecordSet.GetItem`.
- If an argument is missing, verify argument indexes start at `0`.
- If no result is returned, confirm `Shell.SetScriptResult` is called in the subscript.
- After `Shell.ExecuteScript` returns, the parent script's ContinueAll and GlobalContinueAll settings are preserved.

## Related Reference

- `Shell.ExecuteScript`
- `Shell.GetScriptArgument`
- `Shell.SetScriptResult`
- `RecordSet.GetItem`
