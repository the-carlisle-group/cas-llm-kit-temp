
# Report

Represents a report for printing, viewing, and saving.

**Notes:**

- Be sure to review the documentation for all Methods and Properties of the Report object. The types and compatibility of these members depend on how the Report object is generated.

- To display a report in a Wizard, see the WizShowReport object. Only HTML reports are compatible with WizShowReport.

- The Printer property is no longer supported. To specify a printer, pass it as an argument to the Print method.

### Examples

```
⍝ === Step 1: Locate the CAS Report ===
⍝ Define the path to the report in the CAS workspace
reportPath ← CharString.New '\CAS Items\CAS Report\Sample CAS Report'

⍝ Get the current CAS session (the active workspace)
casSession ← CasSession.GetCurrentFile''

⍝ Retrieve the report item from the specified path
reportItem ← casSession.GetItem reportPath

⍝ === Step 2: Generate the Report ===
⍝ Run the report and generate HTML output
⍝ Parameters: report item, output format ('HTML')
reportOutput ← casSession.RunCASReport reportItem 'HTML' 0

⍝ === Step 3: Send Report via Email ===
⍝ Create a new email message object
emailMessage ← Mail.New''

⍝ Set the email subject line
emailMessage.Subject ← 'My report'

⍝ Add the recipient email address
emailMessage.AddTo'user@example.com'

⍝ Set the email body to the HTML report content
emailMessage.Body ← reportOutput.HTML

⍝ Mark the email as HTML format (critical for proper formatting)
⍝ Without this flag, the report will display as plain text
emailMessage.IsHTML ← 1

⍝ Send the email
emailMessage.Send''
```
