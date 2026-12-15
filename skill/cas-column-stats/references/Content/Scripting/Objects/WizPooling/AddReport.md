# AddReport

Adds functionality via a subscript to the popup menu of the pooling screen.

The argument is composed of two items:

[1] Caption for the menu 	CharString

[2] Script to execute	 	ScriptItem	

[3] Additional args		List of objects

The instance of the WizPooling object is supplied as the 0th argument to the script, accessible via Shell.GetScriptArgument. Additional arguments may be accessed starting at 1.
