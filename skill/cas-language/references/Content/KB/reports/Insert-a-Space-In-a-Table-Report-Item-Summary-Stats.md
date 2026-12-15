# Insert a "Space" In a Table Report Item Summary Stats

You can break up a Table Reports Summary stats by inserting a blank summary stat. This will produce a blank line when running to "Excel" and a colon (:) when printing from a standard "Report" output.

## Steps

1. Open Table Report Item Properties and go to "Summary Stats" tab.
2. Insert a new line where the break should be.
3. Leave the Description and Format blank and insert a `(' ')` in the Expression cell.

## Output Results

**Output to "Report":** A colon (:) will appear in the output

**Output to "Excel":** A blank row will appear in the output

This technique allows you to visually separate sections of summary statistics in your reports.
