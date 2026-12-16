# CAS Report JSON templates

These are the skeletons used by `instructions/report.md`. Each block is valid JSON. Copy a template, change only the values named in `instructions/report.md`, and keep everything else, including every `Dictionary`, exactly as it is. They require CAS 7.0.508 or later.

The values in the templates (field names such as STATE, titles, expressions) are examples. Replace them with the user's own.

## Template 1: complete report with one Report Item

This is a whole report. The report-level `CSGrid.Data` holds the column statistics shared by every item. `ItemView` holds the items. Add more items by copying the object in `ItemView` (Template 2) and separating the objects with commas.

```json
{
  "AppendStatsToObjectLocation": "No",
  "ApplyPageLayout": 0,
  "CSGrid": {
    "Data": [
      {"COND":"","DESC":"Loan/Count","EXP":"count LOANID","FMT":"CI12","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""},
      {"COND":"","DESC":"Current/Balance","EXP":"total CURBAL","FMT":"CF16.2","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""},
      {"COND":"","DESC":"WA/Rate","EXP":"wa RATE CURBAL","FMT":"F7.3","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""}
    ],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use stats below}",
  "Comments": [""],
  "EmptyItemsInclude": 1,
  "EmptyItemsText": "No records in this selection or group.",
  "ExcelReportOutputColumnMaxCharWidth": 0,
  "ExcelReportOutputDisplayGridlines": 1,
  "ExcelReportOutputFootnoteTextAlignment": "Left",
  "ExcelReportOutputIncludeGroupingHeader": 1,
  "ExcelReportOutputIncludeOuterBorder": 1,
  "ExcelReportOutputIncludeSelectionHeader": 1,
  "ExcelReportOutputIncludeSubTitleHeader": 1,
  "ExcelReportOutputIncludeTitleHeader": 1,
  "ExcelReportOutputPaddingColumnWidth": 3,
  "ExcelReportOutputPaddingRowHeight": 18,
  "ExcelReportOutputParitionNamedRangeLocalize": 0,
  "ExcelReportOutputRowsBetweenGroupingAndItem": 2,
  "ExcelReportOutputRowsBetweenSelectionAndGrouping": 0,
  "ExcelReportOutputRowsBetweenSubtitleAndSelection": 2,
  "ExcelReportOutputRowsBetweenTitleAndSubtitle": 0,
  "ExcelReportOutputSheetName": "CAS Report",
  "ExcelReportOutputStartColumn": 2,
  "ExcelReportOutputStartRow": 2,
  "ExcelReportOutputSummaryResultAlignment": "Right",
  "ExcelReportOutputWrapAllColumns": 1,
  "ItemView": [
    {
      "AppendStatsToObjectLocation": "No",
      "Apply": "Yes",
      "CSGrid": {
        "Data": [],
        "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
        "MetaData": {"ItemType":"Grid"}
      },
      "Calculation": "",
      "CodeTemplate": "",
      "ColStatsItem": "{use object stats}",
      "Comments": [],
      "Condition": "",
      "ExcelGraph": "[None]",
      "ExcelReportItemOutputColumnOffset": 0,
      "ExcelReportItemOutputNamedRangeName": "",
      "ExcelReportItemOutputRowsAfter": 2,
      "ExcelReportItemOutputRowsBefore": 0,
      "ExcelReportItemOutputSetNamedRange": 1,
      "Field": "STATE",
      "Footnote": [],
      "Format": "I2",
      "ItemTitle": "",
      "KeepEmptyRows": 0,
      "MapGrid": {
        "Data": [],
        "Dictionary": [{"Caption":"From","Description":"From","Field":"FROM","Format":"I10","ListType":"IFTYPE","Other":"","Type":"Text"},{"Caption":"To","Description":"To","Field":"TO","Format":"I20","ListType":"DBFIELD","Other":"","Type":"Text"}],
        "MetaData": {"ItemType":"Grid"}
      },
      "MaskFormat": "None",
      "Range": "None",
      "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"None","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""},
      "RunOn": "Field",
      "SMGrid": {
        "Data": [],
        "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
        "MetaData": {"ItemType":"Grid"}
      },
      "Selection": "",
      "Title": "State",
      "TopBasedOn": "",
      "TopCount": 5,
      "TopExcludeOther": 0,
      "TopIsEnabled": 0,
      "TopOtherLabel": "Other",
      "TotalRowLabel": "Total:",
      "TotalRowsInclude": 1,
      "_ItemName": "State",
      "_ItemPropNS": "#.CAS.CASReport.REPITEM",
      "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
      "_Type": {"Name":"Report Item","Version":null}
    }
  ],
  "OutputType": "HTML",
  "PageLayout": "",
  "ShowInSystemBrowser": 0,
  "SubTitle": "",
  "Title": "Loan Tape Summary",
  "ViewReportLog": 0,
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"CAS Report","MachineName":"","Name":"Loan Tape Summary","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":null,"Version":null}
}
```

## Template 2: Report Item (one per break field)

This is the object that is already inside `ItemView` in Template 1. It inherits the report-level column statistics. Copy it once per field, and change `Field`, `Title`, `_ItemName` and `Format` (and the other properties named in `instructions/report.md`).

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Calculation": "",
  "CodeTemplate": "",
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelGraph": "[None]",
  "ExcelReportItemOutputColumnOffset": 0,
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "Field": "STATE",
  "Footnote": [],
  "Format": "I2",
  "ItemTitle": "",
  "KeepEmptyRows": 0,
  "MapGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"From","Description":"From","Field":"FROM","Format":"I10","ListType":"IFTYPE","Other":"","Type":"Text"},{"Caption":"To","Description":"To","Field":"TO","Format":"I20","ListType":"DBFIELD","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "MaskFormat": "None",
  "Range": "None",
  "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"None","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""},
  "RunOn": "Field",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "State",
  "TopBasedOn": "",
  "TopCount": 5,
  "TopExcludeOther": 0,
  "TopIsEnabled": 0,
  "TopOtherLabel": "Other",
  "TotalRowLabel": "Total:",
  "TotalRowsInclude": 1,
  "_ItemName": "State",
  "_ItemPropNS": "#.CAS.CASReport.REPITEM",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Report Item","Version":null}
}
```

### Replace these properties for a range

Replace both `Range` and `RangeEdit` in the item. Only numeric and date fields get a range.

Regular range (equal buckets 0 to 300000 by 25000):

```json
{
  "Range": "Regular",
  "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"25000","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"0","RangeApply":"Regular","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":"300000"}
}
```

Custom range (break points 0, 60, 80, 110):

```json
{
  "Range": "Custom",
  "RangeEdit": {"Bound":"L < X <= U","Custom":["0","60","80","110"],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"Custom","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""}
}
```

Auto range (RangeFormat is required: set it to the format string of the field, the same as the item Format; F7.3 here):

```json
{
  "Range": "Auto",
  "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"Auto","RangeDataType":"Numeric","RangeFormat":"F7.3","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""}
}
```

Date range (by quarter):

```json
{
  "Range": "Date",
  "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Quarter","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"Date","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""}
}
```

### Replace these properties for Top N

Top 10 values by current balance, with an Other row:

```json
{
  "TopIsEnabled": 1,
  "TopCount": 10,
  "TopBasedOn": "CURBAL",
  "TopExcludeOther": 0,
  "TopOtherLabel": "Other"
}
```

### Replace these properties for item-level column statistics

Pattern A, inherit the report-level statistics unchanged (this is already in Template 2):

```json
{
  "AppendStatsToObjectLocation": "No",
  "ColStatsItem": "{use object stats}"
}
```

Pattern B, inherit and add two columns after the report-level columns. Use `"Before"` instead of `"After"` to put them first. Replace these three properties; `Data` holds only the extra columns:

```json
{
  "AppendStatsToObjectLocation": "After",
  "ColStatsItem": "{use object stats}",
  "CSGrid": {
    "Data": [
      {"COND":"","DESC":"Top 3/Zip Codes","EXP":"1 top 3 ZIP CURBAL","FMT":"","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""},
      {"COND":"","DESC":"WA/LTV","EXP":"wa LTV CURBAL","FMT":"F7.2","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""}
    ],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType": "Grid"}
  }
}
```

Pattern C, replace: the item shows only its own columns (the report-level columns are not used). `Data` holds every row for this item:

```json
{
  "AppendStatsToObjectLocation": "No",
  "ColStatsItem": "{use stats below}",
  "CSGrid": {
    "Data": [
      {"COND":"","DESC":"Loan/Count","EXP":"count LOANID","FMT":"CI12","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""},
      {"COND":"","DESC":"Current/Balance","EXP":"total CURBAL","FMT":"CF16.2","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""}
    ],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType": "Grid"}
  }
}
```

### Summary statistics rows (SMGrid.Data)

Summary statistics show at the bottom of the item. Rows have only five properties:

```json
[
  {"COND":"","DESC":"Min","EXP":"low CURBAL","FMT":"CI12","ONOFF":"On"},
  {"COND":"","DESC":"Max","EXP":"high CURBAL","FMT":"CI12","ONOFF":"On"}
]
```

## Template 3: Partition item

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "Footnote": [],
  "Format": "I10",
  "IncludeMissingRecordsFootnote": 1,
  "ItemTitle": "",
  "KeepEmptyRows": 1,
  "Overlapping": 0,
  "PartitionGrid": {
    "Data": [
      {"DESC":"Current","EXP":"DELQ eq 0","ONOFF":"On"},
      {"DESC":"30 Days","EXP":"DELQ eq 1","ONOFF":"On"},
      {"DESC":"60 Days","EXP":"DELQ eq 2","ONOFF":"On"},
      {"DESC":"90+ Days","EXP":"DELQ ge 3","ONOFF":"On"}
    ],
    "Description": "",
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Selection Statement","Description":"Selection Statement","Field":"EXP","Format":"I25","ListType":"","Other":"","Type":"Text"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I25","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "PartitionRef": "{use statements below}",
  "RunOn": "This Item",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "Delinquency",
  "TotalCountType": "Net",
  "TotalRowLabel": "Total:",
  "TotalRowsInclude": 1,
  "_ItemName": "Delinquency Buckets",
  "_ItemPropNS": "#.CAS.CASReport.PARTITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Partition","Version":null}
}
```

## Template 4: Summary Edit item

```json
{
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "EditsGrid": {
    "Data": [
      {"COND":"","DESC":"Missing LTV","EXP":"pct CURBAL (LTV eq 0)","FMT":"","ONOFF":"On","REL":"gt","VALUE":"10"},
      {"COND":"","DESC":"Average Current Balance","EXP":"avg CURBAL","FMT":"P<$>CI8","ONOFF":"On","REL":"le","VALUE":"25000"}
    ],
    "Description": "",
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Relation","Description":"Relation","Field":"REL","Format":"I5","ListType":"RELATE","Other":"","Type":"Modlist"},{"Caption":"Target Value","Description":"Target Value","Field":"VALUE","Format":"I10","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "FailValue": "False",
  "Footnote": [],
  "ItemTitle": "",
  "PassValue": "True",
  "RunOn": "This Item",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "Data Checks",
  "_ItemName": "Data Checks",
  "_ItemPropNS": "#.CAS.CASReport.SUMEDITITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Summary Edit","Version":null}
}
```

## Template 5: Cross Tab item

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CField": "DELQ",
  "CRange": {},
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "Footnote": [],
  "Group": "All",
  "IColTot": 0,
  "IRowTot": 0,
  "IZeroCol": 0,
  "IZeroRow": 0,
  "ItemTitle": "",
  "NullValue": "0",
  "RField": "STATE",
  "RRange": {},
  "ReportItem": "",
  "RunOn": "This Item",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "State by Delinquency",
  "_ItemName": "Cross Tab",
  "_ItemPropNS": "#.CAS.CASReport.CTABITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Cross Tab","Version":null}
}
```

## Template 6: Multilevel Pooling item

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "FListView": [
    {
      "Apply": "Field",
      "Based": "",
      "Calculation": "",
      "Desc": "Loan Type",
      "Format": "CI12",
      "Name": "RATETYPE",
      "Range": "None",
      "RangeEdit": {},
      "STotal": 1,
      "Top": 0,
      "TopN": "",
      "_ItemName": "Ratetype",
      "_ItemPropNS": "#.CAS.MPOOLING.LVITEM",
      "_ItemVersion": "0"
    },
    {
      "Apply": "Field",
      "Based": "",
      "Calculation": "",
      "Desc": "Coupon",
      "Format": "CF12.4",
      "Name": "RATE",
      "Range": "Regular",
      "RangeEdit": {"Bound":"L < X <= U","Custom":[""],"DateFormat":"Default","DateIncrement":"","FromToDec":"to","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":".5","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"0","RangeApply":"Regular","RangeFormat":"","Sample":[],"Sort":"Ascending","UpperLimit":"10"},
      "STotal": 0,
      "Top": 0,
      "TopN": "",
      "_ItemName": "Field Break",
      "_ItemPropNS": "#.CAS.MPOOLING.LVITEM",
      "_ItemVersion": "0"
    }
  ],
  "Footnote": [],
  "GrandTotal": 1,
  "GroupPercent": "",
  "ItemTitle": "",
  "ItemType": "Multilevel Pooling",
  "ReportItem": "",
  "RunOn": "This Item",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "Rate by Loan Type",
  "_ItemName": "Multilevel Pooling",
  "_ItemPropNS": "#.CAS.CASReport.MLPITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Multilevel Pooling","Version":null}
}
```

## Template 7: Edit Set item

Only with the exact path of an Edit Set that exists in the user's file. In JSON every backslash in the path is written twice.

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "Footnote": [],
  "ItemTitle": "",
  "ReportItem": "\\CAS Items\\Edit Set\\Name of Edit Set",
  "RunOn": "Reference",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "Edit Set",
  "_ItemName": "Edit Set",
  "_ItemPropNS": "#.CAS.CASReport.EDITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Edit Set","Version":null}
}
```

## Template 8: standalone Multilevel Pooling report

A Multilevel Pooling report on its own, not inside a CAS Report. It has its own title, output settings and column statistics. Report-level column statistics from a CAS Report do not apply to it.

```json
{
  "ActionType": "REP",
  "CAS": 0,
  "CSGrid": {
    "Data": [
      {"DESC":"Loan/Count","FMT":"CI12","EXP":"count LOANID"},
      {"DESC":"Current/Balance","FMT":"CF16.2","EXP":"total CURBAL"}
    ],
    "Dictionary": [{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {
      "ItemType": "Grid"
    }
  },
  "CSV": 0,
  "Comments": [],
  "Delimiter": "{comma}",
  "FListView": [
    {
      "Apply": "Field",
      "Based": "",
      "Calculation": "",
      "Desc": "Loan Type",
      "Format": "CI12",
      "Name": "RATETYPE",
      "Range": "None",
      "RangeEdit": {},
      "STotal": 1,
      "Top": 0,
      "TopN": "",
      "_ItemName": "Ratetype",
      "_ItemPropNS": "#.CAS.MPOOLING.LVITEM",
      "_ItemVersion": "0"
    },
    {
      "Apply": "Field",
      "Based": "",
      "Calculation": "",
      "Desc": "Coupon",
      "Format": "CF12.4",
      "Name": "RATE",
      "Range": "Regular",
      "RangeEdit": {"Bound":"L < X <= U","Custom":[""],"DateFormat":"Default","DateIncrement":"","FromToDec":"to","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":".5","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"0","RangeApply":"Regular","RangeFormat":"","Sample":[],"Sort":"Ascending","UpperLimit":"10"},
      "STotal": 0,
      "Top": 0,
      "TopN": "",
      "_ItemName": "Field Break",
      "_ItemPropNS": "#.CAS.MPOOLING.LVITEM",
      "_ItemVersion": "0"
    }
  ],
  "FdName": 0,
  "GrandTotal": 1,
  "GroupPercent": "{None}",
  "HTML": 1,
  "MFIELD": 0,
  "PDF": 0,
  "PageLayout": "Basic Setup",
  "Qualifier": "{double quotes}",
  "REP": 1,
  "RTF": 0,
  "ReportOutputType": "HTML",
  "SaveCas": "",
  "SaveCsv": "",
  "SaveXcel": "",
  "SubTitle": "",
  "Title": "Rate by Loan Type",
  "XCEL": 0,
  "XL": 0,
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.0000000Z","ExternalRef":null,"ItemType":"Multilevel Pooling","MachineName":"","Name":"Rate by Loan Type","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.0000000Z"},
  "lL": "{use stats below}"
}
```

## Template 9: standalone Cross Tab report

A Cross Tab report on its own, not inside a CAS Report.

```json
{
  "ActionType": "HTML",
  "All": 1,
  "CField": "DELQ",
  "CRange": {},
  "CSGrid": {
    "Data": [
      {"DESC":"Loan/Count","FMT":"CI12","EXP":"count LOANID"},
      {"DESC":"Current/Balance","FMT":"CF16.2","EXP":"total CURBAL"}
    ],
    "Dictionary": [{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {
      "ItemType": "Grid"
    }
  },
  "Col": 0,
  "Comments": [],
  "FirstColCellTitle": "",
  "HTML": 1,
  "IColTot": 1,
  "IRowTot": 1,
  "IZeroCol": 0,
  "IZeroRow": 0,
  "NullValue": "0",
  "PDF": 0,
  "PageLayout": "Basic Setup",
  "RField": "STATE",
  "RRange": {},
  "RTF": 0,
  "Row": 0,
  "SubTitle": "",
  "Title": "State by Delinquency",
  "XCEL": 0,
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.0000000Z","ExternalRef":null,"ItemType":"Cross Tab","MachineName":"","Name":"State by Delinquency","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.0000000Z"},
  "lL": "{use stats below}"
}
```

## Template 10: Report Item that runs a saved Cross Tab or Multilevel Pooling report

Inside a CAS Report, a Cross Tab or Multilevel Pooling item can run a saved standalone report from the user's CAS file. Copy Template 5 or Template 6 and replace only these properties. The saved report supplies its own fields and column statistics. The item keeps its own `Title`, `Selection` and `Condition`. Use a path only if the user gave it. Every backslash in the path is written twice.

```json
{
  "RunOn": "Reference",
  "ReportItem": "\\CAS Items\\CrossTab\\Name of saved Cross Tab"
}
```
