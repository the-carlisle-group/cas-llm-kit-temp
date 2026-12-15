
# WizSpecifyFieldsAndRanges

Provides for multiple, ordered, field selection, with additional range information.

The FieldNames, Boundaries, and Increments properties are all StringList objects, and must each contain the same number of items. These properties may be specified before the page is run, in order to provide default values. After the page is run, these properties may be inspected for changes.

The Ranges property is read-only and is instantiated after the page is run. It returns a collection of Range objects.
