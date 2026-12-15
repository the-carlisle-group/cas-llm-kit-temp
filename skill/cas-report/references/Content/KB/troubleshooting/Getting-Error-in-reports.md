# Getting [Error] in Reports

In CAS 5 we introduced more strict validation of Column Statistics. If a Column Statistic does not return a summary result you'll get warning message. If you choose to 'Continue' on the warning the [Error] message will be placed in the result.

## Example

Using the expression `(' ')` to create a blank column will no longer work.

> **Note:** This will cause an error in CAS 5 and later versions.

## Solution

To create a blank column you'll need a blank field in CAS. Instead of using `' '`, use `any BLANK`.

This expression will properly create a blank column without generating errors.
