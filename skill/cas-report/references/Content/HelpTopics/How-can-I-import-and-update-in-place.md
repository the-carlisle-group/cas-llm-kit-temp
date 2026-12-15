# How can I import and update in place?

The updated Import Object is utilized in both CAS and FlipDB. The major changes include:

1. Multiple views of incoming data, transformed/mapped data, and the target data set.
2. Ability to group and drill down into the incoming data before the import is completed.
3. Reporting on data mismatches and changes.
4. Importing and updating directly into CAS files that have existing data sets, without the need for a separate File Update object.

Any existing “Import (Classic)” layouts will remain in CAS unchanged. The new Import is created by right-clicking as shown below…

![](../../images/import-create-new-import.png)

Once in Properties, the *Source type*, the Source name, and the desired *Sheet name* (if importing from Excel) can be set. Note the *Where* property, which allows users to pre-select a subset of the source data to be imported. Once ready to proceed, click *Preprocess*.

![](../../images/import-properties-source-setup.png)

Once the source data is preprocessed, the user lands on the *Transformation* tab. The *Transformation* tab is where field name mapping, data type conversion, and data mapping is performed. There are three additional tabs as well:

1. *Source* – Displays the incoming source data as is.
2. *Target* – Shows any existing data in the current CAS file.
3. *Overview* – Provides useful information related to matching records and fields, and data point changes/differences if the user is importing in place.

![](../../images/import-transformation-tab.png)

Field names are mapped in the *Target* row of the *Transformation* tab. In addition, data type conversions and mapping are done by either button click or keyboard control when on a selected field in the *Target* row.

![](../../images/import-source-tab-view.png)

Clicking the *Date* button will launch the *toDate* Function Helper. Here, you can select some predefined conversion formats, or you can define a format yourself. You can also see the results of some additional commonly run conversions.

![](../../images/import-target-tab-view.png)

![](../../images/import-overview-tab-info.png)

Clicking the *Map* button on the *Transformation* tab will launch the *map Function Helper*.

![](../../images/import-transformation-mapping.png)

Clicking the *Group* button on the *Transformation* tab will group records by whichever field in the Target row is active. In this case, STATE. Furthermore, users can drill down and view the records in each bucket.

![](../../images/import-field-mapping-details.png)

The *Filter* button enables the user to view fields and rows of interest.

![](../../images/import-data-conversion.png)

Setting a Key is required when the user intends to update the Target data in the current CAS file with the new Source data.

![](../../images/import-preview-changes.png)

Once the *Key* is set, there are some additional options for filtering to show data differences on the *Target* tab. Note here that the existing data that is different from the source data is shown in red.

![](../../images/import-validation-results.png)

Here, changes for a specific record…

![](../../images/import-commit-changes.png)

Changes to a specific field…

![](../../images/import-final-confirmation.png)

You can also export a report containing all data point changes to Excel…

![](../../images/import-process-complete.png)

The Overview tab provides a useful summary of various filter categories, along with the ability to double-click and view the details of each line item.

![](../../images/import-updated-data.png)

Clicking the *Import* button launches a dialog box asking the user whether to update or simply overwrite the existing data.

![](../../images/import-results-summary.png)
