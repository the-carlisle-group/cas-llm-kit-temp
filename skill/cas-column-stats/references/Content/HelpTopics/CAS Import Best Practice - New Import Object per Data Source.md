
# CAS Import Best Practice: Create a New Import Object for Each Data Source

## Summary

Create a new import object for every data source whose format differs from the ones you already import. Reuse your existing CAS file, reports and calculations, but give each incoming source its own import mapping.

Starting from a previous CAS file makes sense. Forcing a new source through another source's import mapping does not: CAS will apply the old source's format instructions to data they were never written for.

## Why reusing another source's import object backfires

An import object holds the conversion instructions for one specific incoming format. When a new file arrives with a different layout, those instructions no longer match the data.

* **Wrong conversions.** CAS converts the new data using rules built for a different source, so fields can land in the wrong place or convert incorrectly.
* **Hard-to-trace errors.** Conversions that worked for the original source appear to fail on the new one, and the cause is not obvious.
* **More time, not less.** You will spend longer diagnosing why old conversions don't work on the new format than it would take to map the new file to your CAS field requirements from the start.

## What to reuse and what to create new

The goal is to reuse everything downstream of the import, and build only the mapping fresh.

Component|Reuse or create new|Why
--|--|--
CAS file / template|Reuse|Holds the field structure your work depends on
Reports|Reuse|Work the same once data lands in the right fields
Calculations|Reuse|Run on CAS fields, not on the raw source format
Import object (mapping)|Create new per source|Each source's format needs its own conversion instructions

## Templates and multiple import objects

If you work from a CAS template, expect it to accumulate several import objects over time, one for each incoming source. This is normal and intended: the template stays the single home for your fields, reports and calculations, while each import object handles one source's format.

## Quick guidance

1. Start from your existing CAS file or template.
2. Check whether the new data's format matches a source you already import.
3. Same format: reuse that source's import object.
4. Different format: create a new import object and map the file to your CAS field requirements.
5. Run your existing reports and calculations on the imported data.
