# Importing Data (Import Data Object)

The *Import Data* Object is utilized in both CAS and FlipDB. The major differences between *Import Data* and *Import Classic* are:

1. Multiple views of incoming data, transformed/mapped data and the target data (the current CAS file).

2. More interactive header re-naming, data point value mapping and data type conversions

3. Reporting on data mismatches and changes

4. Importing and updating directly into CAS files that have existing data sets without the need for a separate File Update object.

## Getting Started

Right-click as shown in Figure 1.

![](../../images/import-data-january-2026-fig-1.png)

Figure 1

## Properties Configuration

Once in *Properties*, select the *Source type*, the *Source name* and the desired *Sheet name* (if importing from Excel). Note the *Automatic type conversion* property that tells CAS to guess the correct data types based on the source data to be imported. The default assumption is that the incoming data starts with field names in the first row and data on the second row. That assumption can be overridden here as well. Once ready to proceed click *Preprocess*.

![](../../images/import-data-january-2026-fig-2.png)

Figure 2

## Transformation Tab

Once the source data is preprocessed, the user lands on the *Transformation* tab. The *Transformation* tab is where fieldname mapping, data type conversion and data mapping is performed. There are three additional tabs as well:

1. *Source* - Displays the incoming source data as is
2. *Target* - Shows any existing data in the current CAS file
3. *Overview* - Provides useful information related to matching records and fields, and data point changes/differences if the user is importing in-place.

Field names are changed to the desired value in the *Target* row of the *Transformation* tab. In addition, data type conversions and mapping are done by either button click or keyboard control when on a selected field in the *Target* row.

![](../../images/import-data-january-2026-fig-3.png)

Figure 3

### Date Conversion

If a field should be of Date data type, clicking the *toDate* button will launch the *toDate Function Helper*. Here, you can select from the predefined conversion formats that will produce valid dates. You can also filter to see various results of conversions.

![](../../images/import-data-january-2026-fig-4.png)

Figure 4

### Value Mapping

Clicking the *Map Values* button on the *Transformation* tab will launch the *map Function Helper*.

![](../../images/import-data-january-2026-fig-5.png)

Figure 5

### View Options

The *View* button enables the user to view fields and rows of interest.

![](../../images/import-data-january-2026-fig-6.png)

Figure 6

## Setting the Key Property

Setting the *Key* property is required when the user intends to update the Target data in the current CAS file with the new Source data.

![](../../images/import-data-january-2026-fig-7.png)

Figure 7

Once the *Key* is set, there are some additional options for filtering to show data differences on the *Target* tab.

![](../../images/import-data-january-2026-fig-8.png)

Figure 8

### Data Changes Report

A report containing all data point changes to Excel...

![](../../images/import-data-january-2026-fig-9.png)

Figure 9

![](../../images/import-data-january-2026-fig-10.png)

Figure 10

## Completing the Import

Once ready to complete the Import click the *Import* button.

![](../../images/import-data-january-2026-fig-11.png)

Figure 11

One of two things will happen when you click *Import*. If there is no data in the existing CAS file from a prior import, a confirmation dialog box is displayed:

![](../../images/import-data-january-2026-fig-12.png)

Figure 12

Or... If there is a pre-existing dataset already in the CAS from a prior import, the following options are displayed when Import is clicked.

![](../../images/import-data-january-2026-fig-13.png)

Figure 13

There are multiple options that can be selected under *Update*. The counts here will depend on if the *Key* property (see Figure 7) is set. It is also possible to simply Overwrite the existing data in the current file as well. A confirmation will be displayed whether *Update current CAS data* or *Overwrite current CAS data* is clicked.

![](../../images/import-data-january-2026-fig-14.png)

Figure 14

Or...

![](../../images/import-data-january-2026-fig-15.png)

Figure 15
