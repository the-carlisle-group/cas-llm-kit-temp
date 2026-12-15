# CAS Report prompt to continue execution on Report Item errors.
CAS Report will now prompt the user to Continue or Continue All when a field or calculation definition produces an error. Clicking Continue All will default any subsequent errors to continue. Result output will show invalid in the item result.

![](../../images/kb-cas-report-continue-dialog.png)

![](../../images/kb-cas-report-continue-options.png)

Users can enabled CAS Report logging to see a list of these errors and execution details that will help in troubleshooting. The option is found on the main Options tab.

![](../../images/kb-cas-report-continue-all-dialog.png)

#### Sample Output

```
Current Balance item is being calculated in group None (Default).
Current Balance item is evaluating column statistics conditions.
Current Balance item does not have summary statistics.
Current Balance item has a footnote.
Current Balance item is evaluating column statistics on Field CURBALBAD.
Current Balance item Field CURBALBAD does not exist.
```
