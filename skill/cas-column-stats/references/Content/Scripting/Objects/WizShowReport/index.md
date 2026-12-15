
# WizShowReport

Displays a report in a Wizard object.

The Report property specifies a Report object, an RTFDocument object, an ExcelFile object.

The FileName property may specify the fully qualified pathname of any file that is displayable by Internet Explorer.

Either the Report property or the FileName property may be used. If both are specified, the Report property takes precedence.

If the FileName property is used and the SaveOnNext property is set to 1, then an attempt is made to save the file when Next is pressed in the wizard. This will only work for appropriate file types.
