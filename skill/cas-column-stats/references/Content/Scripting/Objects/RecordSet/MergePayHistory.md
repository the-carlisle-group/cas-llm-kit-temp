# MergePayHistory

The argument is composed of 3 items:

[1] Calculated pay history field name		String

[2] Stated pay history field name		String

[3] Time difference field name		String

The result is composed of 1 item:

	[1]Merged pay history field			Field object.

This method merges the two pay history fields by replacing the trailing 'X's in the calculated pay history field with appropriate values from the stated pay history field, should any exist.

The pay history fields must be synchronized by providing a "time difference" field of negative or positive integers, which represents the difference in months between the starting point of the two pay history fields. The simplest way to calculate this is:

CALC_PAYHIST_ASOF mdiff STATED_PAYHIST_ASOF
This method may be used to combine pay history information from recent experience (calculated) and past experience (stated), into a single pay history field. The result is always the same width as the calculated pay history field (the first item in the argument). More information from the stated pay history field may be used by first padding the calculated pay history with the desired number of X's.
