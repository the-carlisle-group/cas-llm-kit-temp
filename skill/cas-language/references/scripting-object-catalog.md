# CAS scripting object catalog

Every scripting object with its methods and properties. Each member line shows the syntax and a one-sentence summary. Only members listed here exist. Create objects with `.New`; see the Scripting Rules section for syntax rules.

## AccessDatabase
Provides an interface to Microsoft Access database that allows creating a new database file.
- AccessDatabase.Close: `AccessDatabase.Close emptyString` - Close existing Access database.
- AccessDatabase.Create: `AccessDatabase.Create filePath` - Create a new database file.

## Boolean
Represents a Boolean value of 1 or 0.
- Boolean.And: `Boolean.And bool` - True if both values evaluate to true.
- Boolean.Eq: `Boolean.Eq bool` - Check if the object values are equal.
- Boolean.Equal: `Boolean.Equal bool` - Check if the object values are equal.
- Boolean.Format: `Boolean.Format formatType` - Return formatted text according to the argument.
- Boolean.IsFalse: `Boolean.IsFalse emptyString` - Returns Boolean object with 1 if false and 0 if true.
- Boolean.IsTrue: `Boolean.IsTrue emptyString` - Returns a Boolean object with 1 if true and 0 if false.
- Boolean.Not: `Boolean.Not emptyString` - Return the opposite value.
- Boolean.Or: `Boolean.Or bool` - Determined if either value is true.
- Boolean.Show: `Boolean.Show emptyString` - Display object in a modal form.
- Boolean.ToString: `Boolean.ToString emptyString` - Returns a CharString with a 1 or 0.

## CarlisleGroup_CashFlows
Generates and analyzes cash flow projections for a financial instrument, computing values such as price, yield, duration, convexity and average life.
- CarlisleGroup_CashFlows.CalculateAverageLife: `CarlisleGroup_CashFlows.CalculateAverageLife ''` - `CarlisleGroup_CashFlows.CalculateAverageLife ''`
- CarlisleGroup_CashFlows.CalculateConvexity: `CarlisleGroup_CashFlows.CalculateConvexity ''` - `CarlisleGroup_CashFlows.CalculateConvexity ''`
- CarlisleGroup_CashFlows.CalculateDuration: `CarlisleGroup_CashFlows.CalculateDuration ''` - `CarlisleGroup_CashFlows.CalculateDuration ''`
- CarlisleGroup_CashFlows.CalculateModifiedDuration: `CarlisleGroup_CashFlows.CalculateModifiedDuration ''` - Returns the modified duration of the cash flows.
- CarlisleGroup_CashFlows.CalculatePresentValue: `CarlisleGroup_CashFlows.CalculatePresentValue ''` - Returns the present value of the cash flows.
- CarlisleGroup_CashFlows.CalculatePrice: `CarlisleGroup_CashFlows.CalculatePrice ''` - Returns the computed price of the cash flows given a stated yield.
- CarlisleGroup_CashFlows.CalculateYield: `CarlisleGroup_CashFlows.CalculateYield ''` - Returns the computed yield of the cash flows given a stated price.
- CarlisleGroup_CashFlows.Execute: The Execute method returns a RecordSet object.
- CarlisleGroup_CashFlows.GetCashFlowDetails: `CarlisleGroup_CashFlows.GetCashFlowDetails ''` - Returns a RecordSet containing the detailed cash flow schedule.
- CarlisleGroup_CashFlows.GetComputedPrice: `CarlisleGroup_CashFlows.GetComputedPrice ''` - Returns the computed prices for the cash flows as a NumericList.
- CarlisleGroup_CashFlows.GetComputedYield: `CarlisleGroup_CashFlows.GetComputedYield ''` - Returns the computed yields for the cash flows as a NumericList.
- CarlisleGroup_CashFlows.GetProperty: `CarlisleGroup_CashFlows.GetProperty ''` - Returns the value of the named cash flow property.
- CarlisleGroup_CashFlows.GetRecordSet: Returns a RecordSet object containing the name, type, path, fully qualified name and the file object index of each item.
- CarlisleGroup_CashFlows.GetStatus: `CarlisleGroup_CashFlows.GetStatus ''` - Returns the calculation status messages as a StringList.
- CarlisleGroup_CashFlows.SetProperty: `CarlisleGroup_CashFlows.SetProperty ''` - Sets the value of a named cash flow property.

## CasItems
Provides access to CAS items from the current CAS file.
- CasItems.Count: `CasItems.Count emptyString` - Returns the number of items in the CasItems object, including deleted items.
- CasItems.DeleteItem: `CasItems.DeleteItem itemPath` - Delete an item from a CasItems collection.
- CasItems.GetCalcSet: `CasItems.GetCalcSet CasItem` - Get Calculation Set as a RecordSet.
- CasItems.GetCasItem: OBSOLETE: Replaced by [CasItems.GetItem](#Content/Scripting/Objects/CasItems/GetItem)
- CasItems.GetItem: `CasItems.GetItem itemPath` - Return an item from the selected RecordSet. Often used to set the properties of an Import, Export and other objects.
- CasItems.GetItemIndex: `CasItems.GetItemIndex itemPath` - Return the internal index of a CAS object.
- CasItems.GetLocalSelectionCriteriaSelect: `CasItems.GetLocalSelectionCriteriaSelect item` - Get all Local Selection Statements of an items Select tab.
- CasItems.GetRecordSet: `CasItems.GetRecordSet emptyString` - Returns a RecordSet object with the name, type, path, fully qualified name and the object index of each item.
- CasItems.IsLocalSelectionCriteria: `CasItems.IsLocalSelectionCriteria item` - Check if CAS item Selection Criteria is set to Local.
- CasItems.ItemExists: `CasItems.ItemExists path` - Method takes all items in the CasItems object, and copies them back into a file, a RecordSet, or the current CAS file.
- CasItems.PutItem: `CasItems.PutItem item path` - Put an item back and into the CasItems object.
- CasItems.RemoveDeletedItems: `CasItems.RemoveDeletedItems emptyString` - Removes objects from the Deleted Items folder.
- CasItems.Replace: `CasItems.Replace destination` - Replace all items in the destination with the items in this CasItems object. This replaces the entire item collection; it does not merge individual items or replace data records.
- CasItems.SetDefaultPageLayout: `CasItems.SetDefaultPageLayout layoutName` - Set default page layout for printing grids within a wizard.
- CasItems.Show: `CasItems.Show emptyString` - Show CAS Items using a modal grid.

## CASReport
- CASReport.Execute: The Execute method returns a RecordSet object.
- CASReport.RecordSet: The RecordSet property specifies a RecordSet object.
- CASReport.ReportLayout: 

## CasSession
Provides access to the CAS session.
- CasSession.CreateDataTable: `CasSession.CreateDataTable recordSet columnLabels rowLabels` - Create a DataTable CAS item from a RecordSet with optional column and row labels.
- CasSession.DataTableToRecordSet: `CasItems.DataTableToRecordSet emptyString` - Get CAS file Data Table.
- CasSession.DisplayMessages: `CasSession.DisplayMessages continue` - Default Calculation Sets to "Continue All".
- CasSession.ErrorCleanup: `CasSession.ErrorCleanup emptyString` - Method should be used anytime a ":Trap" block is initiated. Cleanup any progress bars and internal session states. This happens automatically when an error occurs outside of a ":Trap - :Else - :EndTrap" code block.
- CasSession.GetCommandLineParameter2: `CasSession.GetCommandLineParameter2 paramName` - Retrieves command line parameters.
- CasSession.GetCurrentFile: `CasSession.GetCurrentFile emptyString` - Get the current CAS file. Selection criteria is ignored.
- CasSession.GetCurrentScriptName: `CasSession.GetCurrentScriptName` - Returns name of current running script.
- CasSession.GetCurrentSelection: `CasSession.GetCurrentSelection emptyString` - Return current CAS file records flagged by the global selection selection criteria.
- CasSession.GetDebugLog: `CasSession.GetDebugLog emptyString` - Returns internal debug log.
- CasSession.GetErrorDetails: `CasSession.GetErrorDetails emptyString` - Get error details.
- CasSession.GetErrorDetailsValue: `CasSession.GetErrorDetailsValue emptyString` - Get error details.
- CasSession.GetFile: `CasSession.GetFile filePath` - Returns a RecordSet Object from another CAS file.
- CasSession.GetGlobal: `CasSession.GetGlobal name` - Retrieve a global object previously specified with PutGlobal.
- CasSession.GetLastError2: `CasSession.GetLastError2 emptyString` - Get error and line of code that caused the error.
- CasSession.GetReferenceFields: Deprecated: Please use [RecordSet.GetDataReference](#Content/Scripting/Objects/RecordSet/GetDataReference).
- CasSession.GetScriptRuntime: `CasSession.GetScriptRuntime emptyString` - Return execution time of this script. The result contains days, hours, minutes and seconds.
- CasSession.GetVersion: `CasSession.GetVersion emptyString` - Returns CAS version. Major, minor and build.
- CasSession.GlobalContinueAll: `CasSession.GlobalContinueAll continue` - Setting the flag to 1 will stop CAS from displaying error messages for calculation errors and assume the ContinueAll option was selected. Caution should be taken that all necessary fields are created in the end result.
- CasSession.InvokeGarbageCollection: `CasSession.InvokeGarbageCollection emptyString` - Return available free memory, in bytes, in the virtual active CAS workspace.
- CasSession.MessageBox: `CasSession.MessageBox message` - Display modal popup message box.
- CasSession.Pause: `CasSession.Pause seconds` - Stop processing for a defined number of seconds. Useful when the script needs to wait for an external process to finish.
- CasSession.PutGlobal: `CasSession.PutGlobal name object` - Store an object as a global variable for later retrieval by GetGlobal.
- CasSession.SetCalcErrorExit: `CasSession.SetCalcErrorExit exit` - Specifies if the script should stop running on calculation errors. There will be no errors.
- CasSession.ThrowException2: `CasSession.ThrowException2 errorMessage errorCode` - Throw an Exception with a custom message and error number. Custom error numbers allowed between 801 - 900.
- CasSession.WriteLogError: `CasSession.WriteLogError msg` - Add an *Error* message to a CAS script log.
- CasSession.WriteLogInfo: `CasSession.WriteLogInfo msg` - Add an *INFO* message to a CAS script log.
- CasSession.WriteLogWarn: `CasSession.WriteLogWarn msg` - Add an *Warn* message to a CAS script log.

## CharString
Represents a character string.
- CharString.Add: `CharString.Add text` - Appends text in-place.
- CharString.BackSpace: `CharString.BackSpace emptyString` - Static method returns a BackSpace character.
- CharString.CarriageReturn: `CharString.CarriageReturn emptyString` - Static method returns a Carriage Return character (CR).
- CharString.Cat: `CharString.Cat text` - Concatenate two strings together.
- CharString.Deb: `CharString.Deb emptyString` - Remove leading and trailing whitespace characters from the CharString.
- CharString.Drop: `CharString.Drop count` - Drop first # number of characters. If a negative number is used, the items will be dropped from the end.
- CharString.DuplicateChar: `CharString.DuplicateChar char` - Duplicates one or more characters.
- CharString.Equal: `CharString.Equal string` - Checks if strings are identical.
- CharString.Escape: `CharString.Escape emptyString` - Static method returns an Escape character (ESC).
- CharString.FirstIndexOf: `CharString.FirstIndexOf string` - Return first starting position of a string. Result is length of the CharString if value does not exist.
- CharString.IndexOf: `CharString.IndexOf string start` - Return starting position of a substring. Starting position of search is required, default to 0 to start at the beginning.
- CharString.InList: `CharString.InList list` - Returns true if this string is found in the supplied StringList.
- CharString.IsEmpty: `CharString.IsEmpty emptyString` - Checks if zero length string.
- CharString.LastIndexOf: `CharString.LastIndexOf string` - Return last starting position of a substring.
- CharString.Length: `CharString.Length emptyString` - Return length of the string.
- CharString.LineFeed: `CharString.LineFeed emptyString` - Static method returns a LineFeed character.
- CharString.NewLine: `CharString.NewLine emptyString` - Static method returns a NewLine character.
- CharString.NonBreakingSpace: `CharString.NonBreakingSpace emptyString` - Static method returns a Non-Breaking Space character (NBSP).
- CharString.NotEqual: `CharString.NotEqual string` - Checks if strings are not identical.
- CharString.Quote: `CharString.Quote text` - Enclose text with a specified character.
- CharString.RegexReplace: `CharString.RegexReplace pattern value` - Replace character using regular expression for matching values.
- CharString.RegexSearch: `CharString.RegexSearch pattern` - Find character values based on a regular expression pattern.
- CharString.RegexSearchEx: `CharString.RegexSearchEx pattern outputCode params` - Find character values based on a regular expression pattern. Method gives greater flexibility by allowing overriding default PCRE engine parameters and result codes.
- CharString.RegexSplit: `CharString.RegexSplit pattern` - Return list containing items split on each match of the regular expression.
- CharString.Replace: `CharString.Replace searchText replaceText` - Creates a copy of the object with every occurrence of a substring replaced with another string.
- CharString.ReplaceIn: `CharString.ReplaceIn form to` - Replaces all occurrences of a target substring with a replacement string.
- CharString.Resize: `CharString.Resize length` - Resizes the string length. Characters will be dropped from the rear if length is shorter than the original string and blanks padded if longer.
- CharString.Show: `CharString.Show emptyString` - Show value in a modal popup.
- CharString.Tab: `CharString.Tab emptyString` - Static method returns a Tab character.
- CharString.Take: `CharString.Take count` - Create a substring with the first # number of characters.
- CharString.TextType: `CharString.TextType value` - Set type of text to be displayed.
- CharString.ToLower: `CharString.ToLower emptyString` - Return CharString with all characters in lowercase.
- CharString.ToNumeric: `CharString.ToNumeric emptyString` - Convert a valid number to a Numeric object. Result value 0 for invalid conversions.
- CharString.ToStringList: `CharString.ToStringList delimiter` - Break up a CharString into separate words of a StringList based on a delimiter.
- CharString.ToUpper: `CharString.ToUpper emptyString` - Return CharString with all characters in uppercase.
- CharString.Trim: `CharString.Trim emptyString` - Remove leading and trailing whitespace characters from the CharString.
- CharString.Without: `CharString.Without char` - Return substring with all specific characters removed.

## Collection
The collection object is used to manage an array of objects of the same type.
- Collection.Add: `Collection.Add object` - The add object to the end in-place.
- Collection.Clear: `Collection.Clear emptyString` - Clear out items in-place.
- Collection.Count: `Collection.Count emptyString` - Count number of objects in the collection.
- Collection.GetItemNumbers: `Collection.GetItemNumbers emptyString` - Create a Collection of Numeric objects of (0,1, 2, ... n) for each Item in the Collection. Numbering starts with the index of 0.
- Collection.Item: `Collection.Item index` - Returns object at specific index.
- Collection.SetItem: `Collection.Item index object` - Replace an item within the Collection.
- Collection.ToDelimitedString: OBSOLETE: Please use the [StringList](#Content/Scripting/Objects/StringList/index) instead.
- Collection.Unique: `Collection.Unique emptyString` - Returns a collection of unique items in the collection.

## ColStat
Create column statistics object.
- ColStat.AddExpression: `ColStat.AddExpression description format expression [sort]` - The AddExpression method adds an expression to the column statistics layout.
- ColStat.GetRecordSet: `ColStat.GetRecordSet emptyString` - Returns a RecordSet object with the description, format, expression and sort values.

## CrossTab
Create a cross tabulation table on the unique items of two fields. Similar to pivot table.
- CrossTab.ColField: `CrossTab.ColField ← field` - Set the name of a field, whose buckets appears in a form of columns.
- CrossTab.ColRange: `CrossTab.ColRange ← range` - Set a Range object that applies to ColField.
- CrossTab.ColTotals: `CrossTab.ColTotals ← bool` - Display column total at the end of each column. Default is false.
- CrossTab.Execute: `CrossTab.Execute emptyString` - Returns the cross tabulation as a RecordSet. The row labels in the result are Text, even when the input row Field is Numeric.
- CrossTab.FormatOutput: `CrossTab.FormatOutput ← bool` - Determines whether the output of CrossTab table will keep the original type (Numeric, Date or Text) or apply the formats defined in the column statistics and change data types to text. Default is false.
- CrossTab.GetCrossTabDoc: `CrossTab.GetCrossTabDoc emptyString` - Return a CrossTab table in an RTF document.
- CrossTab.GetCrossTabRecordSet: `CrossTab.GetCrossTabRecordSet emptyString` - Return a CrossTab table as RecordSet.
- CrossTab.KeepZeroColumns: `CrossTab.KeepZeroColumns ← bool` - Display columns with all blank values. Default is true.
- CrossTab.KeepZeroRows: `CrossTab.KeepZeroRows ← bool` - Display rows with all blank values. Default is true.
- CrossTab.Layout: `CrossTab.Layout ← item` - A path to an existing CrossTab report, which is used for referencing predefined properties.
- CrossTab.NullDisplayValue: `CrossTab.NullDisplayValue ← value` - Text value that replaces any null value in a CrossTab report. Default is -99999.
- CrossTab.NullValue: `CrossTab.NullValue ← number` - Numeric value assigned to a null value as a place holder if null value should appear in a CrossTab result. By default, NullValue is set to -99999, which can be set to any number that does not conflict with the data.
- CrossTab.RecordSet: `CrossTab.RecordSet  ← data` - Set data for the executing a cross tabulation table.
- CrossTab.RowField: `CrossTab.RowField  ← field` - Field used to generate row buckets.
- CrossTab.RowRange: `CrossTab.RowRange  ← range` - Set the Range object which applies to RowField.
- CrossTab.RowTotals: `CrossTab.RowTotals  ← bool` - Display row total at the end of each row. Default is false.
- CrossTab.SetExpression: `CrossTab.SetExpression expression format ; CrossTab.SetExpression colStatsObject ; CrossTab.SetExpression colStatsItem` - Set a calculation layout for a CrossTab table. Can be a summary expression followed by a format string or a column statistics CAS item.
- CrossTab.SetRange: `CrossTab.SetRange axisType rangeObject` - Set range break for rows or columns definition. Method can be ran twice and define both rows and columns for the same object.

## DataList
Produce a list of records from a RecordSet formatted for reporting.
- DataList.Execute: Return an RTFTable object, which may then be appended to a RTFDocument object using the AddTable method.
- DataList.Layout: `DataList.Layout ← itemObject` - Specify CAS Data List item to be utilized as the import template.
- DataList.RecordSet: `DataList.RecordSet ← data` - Set data for output.
- DataList.ShowTotals: `DataList.ShowTotals bool` - Set if total line should appear at the end of the data list. Default is true.

## Date
OBSOLETE: Please use DateStamp instead.

## DateList
Manages a list of dates.
- DateList.Add: `DateList.Add date` - Add new date to the end of the DateList. The result is a Numeric object with the position of the new item.
- DateList.AllIn: `DateList.AllIn dateList` - Returns a Boolean with 1 if all dates in one DateList exist in the other.
- DateList.Cat: `DateList.Cat dateList` - The Cat method returns a new DateList with the current and argument dates combined. The method takes a DateList argument.
- DateList.Count: `DateList.Count emptyString` - Count the number of dates in the DateList.
- DateList.Drop: `DateList.Drop count` - Create a new DateList object without the first # number of dates. If a negative number is used, dates will be dropped from the end.
- DateList.Exists: `DateList.Exists date` - Check if a date value exists in the list.
- DateList.GetInvalidDates: `DateList.GetInvalidDates ''` - Returns a NumericList containing all invalid dates from the DateList.
- DateList.HasInvalidDates: `DateList.HasInvalidDates ''` - Check if the DateList contains any invalid dates.
- DateList.High: `DateList.High emptyString` - Return a DateStamp object with the latest (highest) date value.
- DateList.IndexOf: `DateList.IndexOf date` - Returns a Numeric object with the zero-based index of the first match of a date inside the DateList. If the date does not exist, the value equals the count of the DateList.
- DateList.InsertAt: `DateList.InsertAt date index` - Inserts a date at a specified position in the DateList. Method takes two arguments. First is the new DateStamp object and the second is a Numeric object integer with the insert location (zero-based index).
- DateList.Item: `DateList.Item index` - Returns a DateStamp object containing the Nth date (zero-based index).
- DateList.Low: `DateList.Low emptyString` - Return a DateStamp object with the earliest (lowest) date value.
- DateList.NoneIn: `DateList.NoneIn dateList` - Returns a Boolean with 1 if none of the dates in one DateList exist in the other.
- DateList.Remove: `DateList.Remove index` - Returns a new DateList without the date at the specified index.
- DateList.RemoveInvalidDates: `DateList.RemoveInvalidDates emptyString` - Returns a new DateList with all invalid dates removed.
- DateList.SetItem: `DateList.SetItem index date` - Replace a date within the DateList collection.
- DateList.Show: `DateList.Show title` - The Show method displays the DateList object in a modal form. When running a script, the Show method will pause execution of the script until the form is closed by the user.
- DateList.SomeIn: `DateList.SomeIn dateList` - Returns a Boolean with 1 if any of the dates in one DateList exist in the other.
- DateList.Take: `DateList.Take count` - Create a new DateList object with the first # number of dates.
- DateList.ToCollection: `DateList.ToCollection emptyString` - Method returns a Collection of DateStamp objects.
- DateList.ToField: `DateList.ToField emptyString` - Returns a Date Field object containing the dates from the DateList.
- DateList.ToStringList: `DateList.ToStringList emptyString` - Creates a StringList object with an item for each date in the DateList.
- DateList.Unique: `DateList.Unique emptyString` - Returns a DateList with only unique dates.
- DateList.ZeroInvalidDates: `DateList.ZeroInvalidDates ''` - Returns a new DateList with all invalid dates replaced by zeros (0).

## DateStamp
Manages and manipulates a date.
- DateStamp.AddDays: `DateStamp.AddDays dayCount` - Adds days to a date.
- DateStamp.AddMonths: `DateStamp.AddMonths dayCount` - Adds months to a date.
- DateStamp.Eq: `DateStamp.Eq date` - Checks if two DateStamp object values are equal.
- DateStamp.Equal: `DateStamp.Equal date` - Checks if two DateStamp object values are equal.
- DateStamp.Format: `DateStamp.Format formatType` - Create formatted date output.
- DateStamp.Format2: `DateStamp.Format2 formatString` - Return a formatted date.
- DateStamp.Ge: `DateStamp.Ge date` - Greater than or equal to operator.
- DateStamp.GetDay: `DateStamp.GetDay emptyString` - Return the day.
- DateStamp.GetMonth: `DateStamp.GetMonth emptyString` - Return the month.
- DateStamp.GetQuarter: `DateStamp.GetQuarter emptyString` - Return the quarter.
- DateStamp.GetYear: `DateStamp.GetYear emptyString` - Return the year.
- DateStamp.Gt: `DateStamp.Gt date` - Greater than operator.
- DateStamp.Le: `DateStamp.Le date` - Less than or equal to operator.
- DateStamp.Lt: `DateStamp.Lt date` - Less than operator.
- DateStamp.Ne: `DateStamp.Ne date` - Check if two object values are not equal.
- DateStamp.NewUTC: `DateStamp.NewUTC emptyString` - Returns DateStamp with UTC date.
- DateStamp.NotEqual: `DateStamp.NotEqual date` - Check if two object values are not equal.
- DateStamp.Show: `DateStamp.Show emptyString` - Display object in a modal form.
- DateStamp.SubtractDays: `DateStamp.SubtractDays dayCount` - Subtracts days from a date.
- DateStamp.SubtractMonths: `DateStamp.SubtractMonths dayCount` - Subtracts months from a date.
- DateStamp.ToString: `DateStamp.ToString emptyString` - Returns string representation of the date.

## EditSet
Applies multiple, logical expressions to a RecordSet.
- EditSet.AllPass: `var ← EditSet.AllPass` - Check if all records pass all the edits.
- EditSet.AnyFail: `var ← EditSet.AnyFail` - Check if one or more edits fails. In other words, this property is 0 if all records pass all edits.
- EditSet.Basis: `EditSet.Basis ← option` - The Basis property may be set to 'Relative' or 'Absolute'. The default value is 'Relative'.
- EditSet.ColStats: `EditSet.ColStats ← item` - Set Column Statistics for an object.
- EditSet.CreateEditDescField: `EditSet.CreateEditDescField fieldName` - Create a Field corresponding to the RecordSet to which the EditSet is being applied with the full description rather than just the edit code.
- EditSet.CreateEditField: `EditSet.CreateEditField fieldName` - Create a Field corresponding to the RecordSet to which the EditSet is being applied. If the Basis property is set to *Relative*, the Field object will contain the first (if any) edit that applies to the record.
- EditSet.EditsByRecord: `EditSet.EditsByRecord emptyString ; EditSet.EditsByRecord recordIndex` - Return a RecordSet for all or specific edit result.
- EditSet.EditsByRecordTable: `EditSet.EditsByRecordTable emptyString` - Return result in single RecordSet.
- EditSet.EditSet: `EditSet.EditSet ← item` - Set an Edit Set item template from a CAS file.
- EditSet.Execute: `EditSet.Execute emptyString` - The Execute method evaluates the edits defined in the EditSet layout.
- EditSet.GetEditCodes: `EditSet.GetEditCodes emptyString` - Return a Collection of edit codes.
- EditSet.GetEditDescriptions: `EditSet.GetEditDescriptions emptyString` - Return a collection of edit description.
- EditSet.GetEdits: `EditSet.GetEdits emptyString` - Return Edits tab as a RecordSet. EditSet property must be set before running.
- EditSet.GetEditStatements: `EditSet.GetEditStatements emptyString` - Return a collection of edit statements.
- EditSet.GetObjectOptionsRecordSet: `EditSet.GetObjectOptionsRecordSet supportedTab` - Returns a RecordSet containing the option values for the specified object type.
- EditSet.GetStats: `EditSet.GetStats emptyString` - Return Column Stats tab. EditSet property must be set before running.
- EditSet.KeyFields: `EditSet.KeyFields ← fields` - Specifies a comma separated list of the fields to used on record detail reports.
- EditSet.OmitZeroRows: `EditSet.OmitZeroRows ← option` - This property specifies whether or not zero rows are omitted from the Edit Set Summary Report. Defaults to 0.
- EditSet.RecordsByEdit: `EditSet.RecordsByEdit emptyString` - Return a Collection of RecordSets, with one item for each edit. Each RecordSet contains the records that fall under the corresponding error.
- EditSet.RecordSet: `EditSet.RecordSet ← records` - The RecordSet property specifies a RecordSet object.
- EditSet.RunExcelReport: `EditSet.RunExcelReport *OutputType*` - RunExcelReport method produces an excel report consisted of summary and detail information.
- EditSet.SetEdits: `RecordSet.SetEdits edits` - Override template Edits tab. EditSet property must be set before running.
- EditSet.ShowOnlyKeyFields: `EditSet.ShowOnlyKeyFields ← option` - Return all or key fields only. Default is 1.
- EditSet.SummaryReport: **Deprecated**

## ExcelChart
Generate Excel charts
- ExcelChart.ChartName: Chart sheet title.
- ExcelChart.ChartTitle: Sets top chart title. Input must be a StringList object. Each item in the string list is a new line in the chart title.
- ExcelChart.ChartType: `ExcelChart.ChartType ← name` - Set Excel chart type by name description or Excel chart constant value.
- ExcelChart.Execute: The Execute method returns a RecordSet object.
- ExcelChart.LabelsFieldName: Field name containing description labels to place on chart. Field must be in the applied RecordSet object.
- ExcelChart.Placement: Set location of new chart. Currently you can only place a chart on its own sheet.
- ExcelChart.RecordSet: The RecordSet property specifies a RecordSet object.
- ExcelChart.SeriesFieldNames: Must be a StringList object. Each item represents a field name to use as a chart breakout.
- ExcelChart.SeriesNames: Must be assigned a StringList object.

## ExcelFile
Provides access to Microsoft Excel files.
- ExcelFile.AddSheet: `ExcelFile.AddSheet name` - Add a new sheet the current ExcelFile object. New sheets are placed at the end. New sheet automatically becomes the active sheet.
- ExcelFile.AutoFit: `ExcelFile.AutoFit range` - Resize all columns in the current active sheet.
- ExcelFile.ClearContents: `ExcelFile.ClearContents range` - Clears contents of a specified range.
- ExcelFile.Close: `ExcelFile.Close emptyString` - Closes the current file.
- ExcelFile.ColumnIndexToRange: `ExcelFile.ColumnIndexToRange index` - Convert column index to letter.
- ExcelFile.ColumnLetterToIndex: `ExcelFile.ColumnLetterToIndex letter` - Convert column letter to index.
- ExcelFile.Copy: `ExcelFile.Copy range` - Copy a specified range to the Clipboard.
- ExcelFile.CopySheetTo: `ExcelFile.CopySheetTo xl` - Copy worksheet from one Excel file to another.
- ExcelFile.DeleteColumn: `ExcelFile.DeleteColumn sheetName` - Delete column in the active sheet.
- ExcelFile.DeleteRow: `ExcelFile.DeleteRow rowNumber` - Delete a sheet row in the active sheet.
- ExcelFile.DeleteSheet: `ExcelFile.DeleteSheet name` - Deletes specified sheet.
- ExcelFile.FixSheetName: Make a valid Excel sheet name from CharString object.
- ExcelFile.Get: `ExcelFile.Get range` - Retrieves cell values from an Excel spreadsheet.
- ExcelFile.GetActiveSheetName: `ExcelFile.GetActiveSheetName emptyString` - Get current Active sheet.
- ExcelFile.GetActiveSheetPageCount: `ExcelFile.GetActiveSheetPageCount emptyString` - Get number of pages that will be printed from the active sheet.
- ExcelFile.GetActiveWorkbookName: `ExcelFile.GetActiveWorkbookName emptyString` - Return active workbook name.
- ExcelFile.GetCellCollection: `ExcelFile.GetCellCollection rangeString` - Returns a Collection object containing Collections that represent each cell for the specified range. Each of the internal Collections has three items.
- ExcelFile.GetColumnRangeByIndex: `ExcelFile.GetColumnRangeByIndex range index` - Get single column range from another defined range. I.e. A1:D10 get A1:A10.
- ExcelFile.GetColumnValues: `ExcelFile.GetColumnValues range [expectedType]` - Extract values from a column range in an Excel spreadsheet and return them as a typed list object (NumericList, DateList, or StringList).
- ExcelFile.GetRecord: `ExcelFile.GetRecord emptyString` - This method returns a Record object created from single-cell named ranges. It takes an empty '' argument.
- ExcelFile.GetRowRangeByIndex: `ExcelFile.GetRowRangeByIndex range index` - Get single row range from another defined range. I.e. A1:D10 get A2:D2.
- ExcelFile.GetRowValues: `ExcelFile.GetRowValues range [expectedType]` - Extract values from a row range in an Excel spreadsheet and return them as a typed list object (NumericList, DateList, or StringList).
- ExcelFile.GetSheetNames: `ExcelFile.GetSheetNames emptyString` - Get all sheet names.
- ExcelFile.GetUsedRange: `ExcelFile.GetUsedRange emptyString` - Return string representation of the used range for the active sheet.
- ExcelFile.GetWorkbookNames: `ExcelFile.GetWorkbookNames emptyString` - Get Excel session workbook names.
- ExcelFile.GetWorkbookRanges: `ExcelFile.GetWorkbookRanges emptyString` - Gets list and details of all the Named Ranges in the file. Only named range objects will be returned.
- ExcelFile.InsertCheckbox: `ExcelFile.InsertCheckbox range value` - Insert a Checkbox control into a cell range.
- ExcelFile.InsertPicture: `ExcelFile.InsertPicture path location [offsetLeft] [offsetTop] [width] [height]` - Insert an image object into the sheet.
- ExcelFile.InsertRecordSet: This method inserts the data (without column titles) of a RecordSet into an Excel spreadsheet at a specified cell. The cell specification may be in 'A1:B1' format, or a named range.
- ExcelFile.InsertRows: `ExcelFile.InsertRows start count` - Insert a number of blank rows at a specified row.
- ExcelFile.IsCheckbox: `ExcelFile.IsCheckbox range` - Check if a cell contains a Checkbox control.
- ExcelFile.MakeVisible: `ExcelFile.MakeVisible flag` - Makes the Excel session associated with an Excel file visible or invisible.
- ExcelFile.MoveSheetBefore: `ExcelFile.MoveSheetBefore beforeSheetName` - Moves the active worksheet before another sheet.
- ExcelFile.Open: `ExcelFile.Open filePath [password] [readOnly] [newInstance]` - Open an Excel file.
- ExcelFile.PasteSpecial: Pastes the contents of the Clipboard to a specified range.
- ExcelFile.Print: `ExcelFile.Print emptyString` - Print the current sheet to the default printer.
- ExcelFile.PrintCustom: `ExcelFile.PrintCustom from to name` - Print page range to a specific printer.
- ExcelFile.ProtectSheet: `ExcelFile.ProtectSheet password` - Set password protection for the active worksheet. Equivalent to selecting [Tools/Protection/Protect Sheet] from the main Excel menu.
- ExcelFile.ProtectWorkbook: `ExcelFile.ProtectWorkbook password` - Protects a workbook. Equivalent to selecting Tools/Protection/Protect Workbook from the main Excel menu.
- ExcelFile.Put: The Put method places data into an Excel spreadsheet. The result is a CharString object with the actual range used for the data.
- ExcelFile.PutCellCollection: `ExcelFile.PutCellCollection coll` - Put a Cell Collection structure back into Excel. See GetCellCollection
- ExcelFile.PutRecordSet: `ExcelFile.PutRecordSet rs` - Inserts RecordSet data with a header using the Data HashMap for data formatting.
- ExcelFile.PutWorkbookRange: The PutWorkbookRange method places data into an Excel spreadsheet. It works identical to the Put method unless a second argument is specified. The defined range is set within the workbook and not on the ActiveSheet.
- ExcelFile.RangeColumnCount: `ExcelFile.RangeColumnCount range` - Get number of columns in a range definition.
- ExcelFile.RangeDropColumns: `ExcelFile.RangeDropColumns range count` - Drop columns from beginning or end of the range. Negative count drops from the end.
- ExcelFile.RangeDropRows: `ExcelFile.RangeDropRows range count` - Drop rows from beginning or end of the range. Negative count drops from the end.
- ExcelFile.RangeRowCount: `ExcelFile.RangeRowCount range` - Get number of rows in a range definition.
- ExcelFile.RangeScopeActiveSheet: `ExcelFile.RangeScopeActiveSheet ← scopeBoolean` - A Boolean property that determines the scope for named range lookups when retrieving data by range address or name.
- ExcelFile.RemoveSheetPassword: `ExcelFile.RemoveSheetPassword pw` - Remove current active sheet password. The method takes a CharString containing the current password.
- ExcelFile.RenameSheet: `ExcelFile.RenameSheet newName` - Renames the active sheet.
- ExcelFile.Run: `ExcelFile.Run macroName` - Runs an Excel macro.
- ExcelFile.RunMacro: `ExcelFile.RunMacro macroName` - Runs an Excel macro.
- ExcelFile.Save: `ExcelFile.Save emptyString` - The save the current file. If the file is a new unnamed Excel file, use the SaveAs method should be used.
- ExcelFile.SaveAs: `ExcelFile.SaveAs path` - This method saves the file under a new name.
- ExcelFile.SaveAsFmt: `ExcelFile.SaveAsFmt path xlFileType` - Save the file using a specific format.
- ExcelFile.SaveAsPDF: `ExcelFile.SaveAsPDF path` - Save the current active sheet as a PDF file. Method uses the CAS PDF printer, which must be correctly installed.
- ExcelFile.SetActiveSheet: `ExcelFile.SetActiveSheet name` - Set the active sheet of the workbook.
- ExcelFile.SetActiveWorkbook: `ExcelFile.SetActiveWorkbook name` - Set workbook to be active in ExcelFile object.
- ExcelFile.SetCheckboxValue: `ExcelFile.IsCheckbox range value` - Set a Checkbox to On/Off in a cell.
- ExcelFile.SetRangeAlignmentHorizontal: `ExcelFile.SetRangeAlignmentHorizontal range alignment` - Set horizontal range alignment.
- ExcelFile.SetRangeAlignmentVertical: `ExcelFile.SetRangeAlignmentVertical range alignment` - Set vertical range alignment.
- ExcelFile.SetRangeBackgroundColor: `ExcelFile.SetRangeBackgroundColor range color` - Set border colors.
- ExcelFile.SetRangeBorder: `ExcelFile.SetRangeBorder range bordersDefinition` - Set border details for an Excel range.
- ExcelFile.SetRangeBorderColor: `ExcelFile.SetRangeBorderColor range color type` - Set border colors.
- ExcelFile.SetRangeColumnWidth: `ExcelFile.SetRangeColumnWidth range width` - Set the width of columns in a specified range.
- ExcelFile.SetRangeFontFormat: `ExcelFile.SetRangeFontFormat range style` - Set font style for a range of cells.
- ExcelFile.SetRangeFormat: `ExcelFile.SetRangeFormat range format` - Format a range of cells.
- ExcelFile.SetRangeFormula: `ExcelFile.SetRangeFormula range formula` - Set a formula for a whole range.
- ExcelFile.SetRangeFreezePanes: `ExcelFile.SetRangeFreezePanes range flag` - Define a range to freeze on a sheet.
- ExcelFile.SetRangeMergeCells: `ExcelFile.SetRangeMergeCells range flag` - Set whether a range is merged.
- ExcelFile.SetRangeName: `ExcelFile.SetRangeName range name` - Define a named range.
- ExcelFile.SetRangePrintTitleRows: `ExcelFile.SetRangePrintTitleRows range flag` - Define a range to be used as print title rows.
- ExcelFile.SetRangeRowHeight: `ExcelFile.SetRangeRowHeight range height` - Set the height of rows in a specified range.
- ExcelFile.SetRangeWrapText: `ExcelFile.SetRangeWrapText range flag` - Set text wrapping for a cell range.
- ExcelFile.SetSheetMargins: `ExcelFile.SetSheetMargins marginsDefinition` - Set sheet margins.
- ExcelFile.SetSheetOrientation: `ExcelFile.SetSheetOrientation orientation` - Set sheet orientation.
- ExcelFile.SetSheetPassword: `ExcelFile.SetSheetPassword pw` - Set current active sheet password. The method takes a CharString containing the password.
- ExcelFile.SetTabColor: `ExcelFile.SetTabColor color` - Set Tab color of the current sheet. Tab color is defined by a hex string.
- ExcelFile.SetWorkbookPassword: `ExcelFile.SetWorkbookPassword pw` - Set or remove current file password. The method takes a CharString containing the password or a blank string to remove a password.
- ExcelFile.SetWorkbookViewType: `ExcelFile.SetWorkbookViewType view` - Set workbook view type.
- ExcelFile.SheetDisableGridLines: `ExcelFile.SheetDisableGridLines disable` - Disable sheet grid lines. A Boolean argument of 1 to disable and 0 to enable.
- ExcelFile.SheetDisableHeadings: `ExcelFile.SheetDisableHeadings disable` - Disable sheet headings. A Boolean argument of 1 to disable and 0 to enable.
- ExcelFile.SheetInsertPicture: `ExcelFile.SheetInsertPicture path cell` - Insert a picture into a sheet. The method takes two arguments. First is a CharString containing the image path. The second is also a CharString with the Cell that will be used as the top left position of the image.
- ExcelFile.Show: `ExcelFile.Show emptyString` - Show Excel session. Same as ExcelFile.MakeVisible 1
- ExcelFile.ToColumnRanges: `ExcelFile.ToColumnRanges range` - Convert a CharString object with a range spanning multiple columns into a StringList object containing a value with a range for each column of the original range.
- ExcelFile.ToRowRanges: `ExcelFile.ToRowRanges range` - Convert a range text representation (A1:B5) that spans multiple rows into a StringList with a range value of each row.
- ExcelFile.UpdateScreen: `ExcelFile.PutRecordSet rs` - Disable or enable screen updating while working with a hidden Excel session. Disabling the update can drastically enhance performance between CAS and Excel.

## Export
Exports data to a file.
- Export.Execute: Execute method will export the data to the file type and layout specified by the ExportLayout. The Export will ignore Global Selection criteria but will honor local Selection Criteria.
- Export.ExportLayout: `Export.ExportLayout ← item` - Set CAS Export item to be used as a field layout.
- Export.FileName: `Export.FileName ← path` - Override export filepath set in layout. Requires a complete path to destination file.
- Export.RecordSet: `CrossTab.RecordSet  ← data` - Set export data.

## Field
Generate or modify RecordSet fields.
- Field.Add: `Field.Add field` - Append records to a Field. The right argument must be a Field of the same data type.
- Field.And: `Field.And boolField` - Logical *and* of two Boolean fields.
- Field.CollectionOfUniques: `Field.CollectionOfUniques emptyString` - This method returns a Collection containing the unique values of the Field.
- Field.Count: `Field.Count emptyString` - Count number of items in the field.
- Field.DataType: `Field.DataType` - Read-only property that specifies the data type of a field.
- Field.DeleteExtraBlanks: `Field.DeleteExtraBlanks emptyString` - Squeeze out blank rows from a field.
- Field.Desc: `Field.Desc` - Desc specifies the description of the field.
- Field.First: <b><font color="red">OBSOLETE: Please use a different approach...</font></b>
- Field.FrequencyCount: `Field.FrequencyCount emptyString` - Get frequency of each unique value.
- Field.GetDataType: `Field.GetDataType emptyString` - Get the field data type.
- Field.GetFormat: `Field.GetFormat emptyString` - Get field format string.
- Field.GetValue: `Field.GetValue index` - Get a field value at a specific location.
- Field.Index_Method: `Field.Index index` - Return a 1 item Field object with the with the value at the specified index.
- Field.MakeAutoKey: `Field.MakeAutoKey width` - Takes a Text Field and zero fill formats it according to the right argument.
- Field.Name: `Field.Name` - Specifies the name of the field.
- Field.Not: `Field.Not emptyString` - Get the inverse value of a boolean.
- Field.Or: `Field.Or boolField` - Logical *or* of two Boolean fields.
- Field.SaveAs: `Field.SaveAs savePath` - Save the value to a text file. Data will be formatted according to the Format property.
- Field.SetFormat: `Field.SetFormat format` - Set field format string.
- Field.SetValue: `Field.SetValue index value` - Set field value at a specific location.
- Field.Show: `Field.Show emptyString` - Display object in a modal form.
- Field.Spline: Calculates a cubic spline. The RecordSet contains Spline interpolant values which correspond to each value in the NumericList.
- Field.ToCollection: `Field.ToCollection emptyString` - Method returns a collection of CharString, Numeric, or DateStamp objects depending on the data type of the field.
- Field.ToDateField: `Field.ToDateField format` - Convert a Numeric or Text field to Date.
- Field.ToDelimitedString: <b><font color="red">OBSOLETE: Please use the StringList instead...</font></b>
- Field.ToNumericField: `Field.ToNumericField emptyString` - Convert a Text or Date field to Numeric.
- Field.ToNumericList: `Field.ToNumericList emptyString` - Return a NumericList object, containing a list of records.
- Field.ToStringList: `Field.ToStringList emptyString` - Get a StringList of all the records. Numeric and Date fields will be formatted according to the result of the GetFormat property.
- Field.ToTextField: `Field.ToTextField format` - Convert a Numeric or Date field to Text.
- Field.Unique: `Field.Unique emptyString` - Get unique values of the field.

## FieldCheck
The RecordSet property specifies a RecordSet to operate on. The ReferenceRecordSet property specifies a RecordSet whose data reference and field codes are referred to. The UseDataHashMap property (0 by default) indicates whether the data HashMap is used instead of the data reference.
- FieldCheck.AddField: `FieldCheck.AddField field` - Adds a Field to the FieldCheck operation.
- FieldCheck.AddFields: The AddFields method adds a list of field names to the Fields property. The argument to this method must a simple string, CharString object or String object, whose value is field names separated by commas
- FieldCheck.AllBlankFields: `result ← FieldCheck.AllBlankFields` - The AllBlankFields property is a CharString object whose value is a comma delimited list of text field(s) where all values are blank (empty or all spaces). This property only exists after Execute method has been run.
- FieldCheck.AllZeroFields: `result ← FieldCheck.AllZeroFields` - The AllZeroFields property is a CharString object whose value is a comma delimited list of numeric or date field(s) where all values are zero. This property only exists after Execute method has been run.
- FieldCheck.CodeMapFields: Specifies a list of field names that appear in the field codes table in a Field Check CAS item layout. It is a CharString object whose value is a comma delimited list of field names
- FieldCheck.ConstantValuedField: The ConstantValuedFields property is a CharString object whose value is a comma delimited list of constant valued field(s). This property only exists after Execute method has been run.
- FieldCheck.Execute: The Execute method returns a RecordSet object.
- FieldCheck.Fields: The Fields property specifies the fields to be selected. It may be specified directly, or appended to via the AddFields method.
- FieldCheck.GetDataTypeDetail: The GetDataTypeDetail method generates a 3-field RecordSet with field names, data type of the master RecordSet, and data type of the referred RecordSet. It takes a string argument of property created by Execute method;
- FieldCheck.GetLayout: The GetLayout method retrieves a field check layout from CAS. The argument for this method is a Field Check CAS item or a path to a Field Check CAS item
- FieldCheck.InvalidCodeFields: The InvalidCodeFields property is a CharString object whose value is a comma delimited list of field(s) with invalid field codes. This property only exists after Execute method has been run.
- FieldCheck.InvalidTypeFields: The InvalidTypeFields property is a CharString object whose value is a comma delimited list of field(s) with non-standard data type. This property only exists after Execute method has been run.
- FieldCheck.MissingFields: The MissingFields property is a CharString object whose value is a comma delimited list of field(s) in the data reference that is not found in the data dictionary.
- FieldCheck.RecordSet: The RecordSet property specifies a RecordSet object.
- FieldCheck.ReferenceRecordSet: The ReferenceRecordSet property specifies a RecordSet whose data reference and field codes are referred to.
- FieldCheck.RemoveFields: The RemoveFields property specifies whether or not the fields listed in Fields property will be included or excluded from the data reference. The value of this property must either 1 or 0(default).
- FieldCheck.RTFReport: Create a RTFReport with the following field lists:
- FieldCheck.UnrecognizedFields: The UnrecognizedFields property is a CharString object whose value is a comma delimited list of field(s) unrecognized by the data reference. This property only exists after Execute method has been run.
- FieldCheck.WideTextFormatFields: `result ← FieldCheck.WideTextFormatFields` - The WideTextFormatFields property is a CharString object whose value is a comma delimited list of text field(s) with format strings 64 or more characters wide. This property only exists after Execute method has been run.
- FieldCheck.WideTextValueFields: `result ← FieldCheck.WideTextValueFields` - The WideTextValueFields property is a CharString object whose value is a comma delimited list of text field(s) with data values 64 or more characters wide. This property only exists after Execute method has been run.
- FieldCheck.ZeroBlankFields: The BlankZeroFields property is a CharString object whose value is a comma delimited list of field(s) containing all blank or all zero. This property only exists after Execute method has been run.

## FieldCompare
Compare and verify differences between 2 RecordSet objects. The following properties must be set before running any method; RecordSet1, RecordSet2, Key1 and Key2. MatchingRecords and RecordsWithChanges are generated after running Compare method.
- FieldCompare.Compare: `FieldCompare.Compare emptyString` - Operate the comparison procedure. This method does not return an result. It generates MatchingRecords and RecordWithChanges properties.
- FieldCompare.CountMatchingRecords: `FieldCompare.CountMatchingRecords emptyString` - Return a total number of records found in both RecordSets.
- FieldCompare.CountRecordWithChanges: `FieldCompare.CountRecordWithChanges emptyString` - Return a total number of records that have different field values between the primary RecordSet and the secondary RecordSet.
- FieldCompare.CountTotalChanges: `FieldCompare.CountTotalChanges emptyString` - Return a total number of changes occur between the primary RecordSet and the secondary RecordSet.
- FieldCompare.ExcludeZero: `FieldCompare.ExcludeZero ← bool` - Indicate whether field(s) with zero difference should be displayed in the summary table. It is set to 0 by default.
- FieldCompare.File1: `FieldCompare.File1 ← name` - Name identifies RecordSet1. By default, it is the original file name of the RecordSet1 and appears in information within FieldCompare reports.
- FieldCompare.File2: `FieldCompare.File2 ← name` - Name identifies RecordSet2. By default, it is the original file name of the RecordSet2 and appears in information within FieldCompare reports.
- FieldCompare.GetMatchDetails: `FieldCompare.GetMatchDetails ''` - Returns a RecordSet with the matching record details from the comparison.
- FieldCompare.InfoPara: `FieldCompare.InfoPara emptyString` - Return an RTFParagraph object that contains brief information of the field comparison. Note that the information of field comparison is only available after the comparison has been executed.
- FieldCompare.Key1: `FieldCompare.Key1 ← fieldname` - A valid field name from the primary RecordSet. The field must be a text field and is used as a key field. The value of Key1 overwrites the original Key property of RecordSet object assigned as RecordSet1.
- FieldCompare.Key2: `FieldCompare.Key2 ← fieldname` - A valid field name from the secondary RecordSet. The field must be a text field and is used as a key field. The value of Key2 overwrites the original Key property of RecordSet object assigned as RecordSet2.
- FieldCompare.Layout: `FieldCompare.Layout ← item` - Predefine FieldCompare item layout form GUI [Field Comparison](http://www.carlislegroup.com) object.
- FieldCompare.MatchingRecords: A numeric value of a total number of records found in both RecordSets. This property is generated after Compare or any FieldCompare methods are run.
- FieldCompare.RecordSet1: `FieldCompare.RecordSet1 ← data` - Primary RecordSet object for the field comparison. This property must be specified before running any method.
- FieldCompare.RecordSet2: `FieldCompare.RecordSet2 ← data` - Secondary RecordSet object for the field comparison. This property must be specified before running any method.
- FieldCompare.RecordWithChanges: A numeric value of a total number of records that have different field values between primary RecordSet and secondary RecordSet. This property is generated after Compare or any FieldCompare report methods are run.
- FieldCompare.RunDetailRecordSet: `FieldCompare.RunDetailRecordSet emptyString` - Return a RecordSet object containing the detailed result of the field comparison. File names of RecordSet1 and RecordSet2 are used for field names in the output RecordSet.
- FieldCompare.RunDetailRTFDoc: `FieldCompare.RunDetailRTFDoc emptyString` - Return an RTFDocument object containing the detailed report of the comparison.
- FieldCompare.RunDetailTable: `FieldCompare.RunDetailTable emptyString` - Return an RTFTable object containing the detailed report of the comparison.
- FieldCompare.RunDifferenceTable: `FieldCompare.RunDifferenceTable emptyString` - Return an RTFTable object containing numbers of differences between 2 RecordSets on each matched field.
- FieldCompare.RunExcelReport: `FieldCompare.RunExcelReport emptyString` - Produce an ExcelFile containing the summary and detailed information.
- FieldCompare.RunSummaryRecordSet: `FieldCompare.RunSummaryRecordSet emptyString` - Return a RecordSet object containing the summary result of the comparison.
- FieldCompare.RunSummaryRTFDoc: `FieldCompare.RunSummaryRTFDoc emptyString` - Return an RTFDocument object containing a summary report
- FieldCompare.RunSummaryTable: `FieldCompare.RunSummaryTable emptyString` - Returns an RTFTable object containing the summary information as the results of evaluating the specified summary expressions on both record sets before and after matching.
- FieldCompare.SelectField: `CrossTab.SelectField ← action fieldlist` - Specify a field selection for comparison. All fields in the RecordSets are included by default. For any specific field selections, SelectField is defined by 2 values; action('Omit or 'Only') and a list of fields...
- FieldCompare.SetColStats: `FieldCompare.SetColStats colStatsItem ; FieldCompare.SetColStats colStatsObject` - Set column statistics in order to display statistic table in a summary report.
- FieldCompare.SetTolerance: `FieldCompare.SetTolerance numfield factor` - Set a tolerance factor on a numeric field for the comparison.
- FieldCompare.ShowDifferenceTable: `FieldCompare.ShowDifferenceTable ← bool` - Determine whether a table of field differences appears in the summary report. It is 1 by default.
- FieldCompare.ShowSummaryTable: `FieldCompare.ShowSummaryTable ← bool` - Determine whether a summary table appears in the summary report. It is 0 by default.

## FlipDB
FlipDB is a relational database management system built into CAS that was designed to solve complex data problems from the mortgage and asset finance business.
- FlipDB.DataTableToRecordSet: `FlipDB.DataTableToRecordSet dt` - Return a CAS RecordSet from a FlipDB DataTable object.
- FlipDB.RecordSetToDataTable: `FlipDB.RecordSetToDataTable rs` - Return a FlipDB DataTable object from a CAS RecordSet object.

## Frequency
Computes a frequency or distribution table.
- Frequency.ColStats: `Frequency.ColStats ← itemObject` - Specify a Column Statistics item from a CAS file or RecordSet.
- Frequency.Execute: `Frequency.Execute emptyString ` - Method computes the frequencies and returns a RecordSet object.
- Frequency.Field: `Frequency.Field ← name` - Set the name of the field to operate on.
- Frequency.IncludeTotals: `Frequency.IncludeTotals ← totals` - Set whether or not totals should be included. Default is 0.
- Frequency.IncludeZeroRows: `Frequency.IncludeZeroRows ← flag` - Set whether or not zero rows should be included. Default is 0.
- Frequency.Range: `Frequency.Range ← range` - Define a Range object for numeric and date fields.
- Frequency.RecordSet: `Frequency.RecordSet ← data` - Set data for frequency calculation.

## HashMap
Generic collection of scripting Objects stored as Key-Value pairs. Key can be any valid character string.
- HashMap.Add: `HashMap.Add key value` - Add new Key-Value pair to a HashMap.
- HashMap.Clear: `HashMap.Clear emptyString` - Remove all elements from a HashMap.
- HashMap.Count: `HashMap.Count emptyString` - Count the number of items in the HashMap.
- HashMap.Exists: `HashMap.Exists key` - Check if a Key exists in the HashMap.
- HashMap.GetKeys: `HashMap.GetKeys emptyString` - Get list of all Keys in the HashMap.
- HashMap.GetValue: `HashMap.GetValue key` - Get the value for a key in the HashMap. Returned value will be a reference to the original object.
- HashMap.GetValueOrDefault: `HashMap.GetValueOrDefault key defaultValue` - Get the value for a key in the HashMap, or return a default value if the key does not exist. Returns a reference to the original object if the key exists.
- HashMap.GetValueType: `HashMap.GetValueType key` - Get Value object type.
- HashMap.Remove: `HashMap.Remove key` - Remove existing Key-Value pair from the HashMap.
- HashMap.SetValue: `HashMap.SetValue key value` - Overwrite the value of an existing Key-Value pair to a HashMap.

## Import
Imports a file data into a RecordSet.
- Import.ErrorOnUserInput: `Import.ErrorOnUserInput ← signalError` - Force a trappable error instead of presenting a query. The default is false, which preserves the current behavior. Set it to 1 to force the error.
- Import.ErrorOnUserInputBatch: `Import.ErrorOnUserInputBatch ← signalError` - Set whether to throw an error or use the default New Fields Action specified in the Import (Classic) settings.
- Import.ExcelSheetName: `Import.ExcelSheetName ← sheetName` - Set Excel sheet name.
- Import.Execute: `Import.Execute input` - Import data from source.
- Import.ExportLayoutToExcel: The method will export an assinged ImportLayout value to an ExcelFile object with three sheets.
- Import.FileName: `Import.FileName ← fileName` - Complete path to source data file.
- Import.GetFileName: `Import.GetFileName emptyString` - Returns file path set in the properties of ImportLayout.
- Import.GetObjectOptionsRecordSet: `Import.GetObjectOptionsRecordSet tabName` - Return a RecordSet object with grid settings for option specified in the right argument.
- Import.ImportLayout: `Import.ImportLayout ← itemObject` - Specify CAS Import Data or Import (Classic) item to be utilized as the import template.
- Import.SetFileName: `Import.SetFileName fileName` - Set the FileName property.

## Mail
Sends an email message.
- Mail.AddAttachment: Add attachments to an outgoing email.
- Mail.AddBCC: The AddBCC method is used to add BCC recipient email addresses.
- Mail.AddCC: The AddCC method is used to add CC recipient email addresses.
- Mail.AddTo: The AddTo method is used to add recipient email addresses.
- Mail.Body: The Body property specifies the body text. This can be a literal or a CharString object.
- Mail.Domain: The optional CharString property sets a logon domain when using SendSMTP. Default is '' and nothing is set.
- Mail.EnableSSL: The Boolean property enables SSL for the SMTP connection when using SendSMTP. Default is 0.
- Mail.IsHTML: Force the Mail object to treat the Body text as HTML.
- Mail.LogonRequired: LogonRequired takes a Boolean object. The default is 0. This specifies if the outgoing SMTP server requires a logon to send mail. The Username and Password properties must be set if this property is set to 1.
- Mail.OpenMsgWindow: Opens an Outlook message window. Can be modal and non-modal. The CAS Mail object does not update its properties if changes are made in the displayed mail item.
- Mail.Password: Outgoing SMTP server password. Required if the LogonRequired property is set to 1.
- Mail.Port: The Port property specifies the outgoing port of the SMTP mail server, usually 25 (the default) or 587 for SSL.
- Mail.ReplyTo: The ReplyTo property specifies the email address that appears to the sender when replying (usually the same as the Sender property.)
- Mail.Send: `Mail.Send emptyString ` - The Send method sends the email via Microsoft Outlook.
- Mail.Sender: The property specifies who is sending the email.
- Mail.SendReport: Send a Report object HTML via Microsoft Outlook.
- Mail.SendSMTP: The SendSMTP method sends the email using SMTP directly. This method requires the setting of additional properties like Sender (properties that are automatically handled if using Outlook).
- Mail.ServerID: ServerID is the outgoing SMTP server address
- Mail.SetDeferredDelivery: `Mail.SetDeferredDelivery date time` - Set future date and time to send message in Outlook.
- Mail.Subject: The Subject property specifies the subject line of the email.
- Mail.Username: Outgoing SMTP server username. Required if the LogonRequired property is set to 1.

## MultilevelPooling
Generate a multilevel pooling table from a RecordSet.
- MultilevelPooling.AddFieldBreak: `MultilevelPooling.AddFieldBreak field [range] [subtotal]` - Add new field break.
- MultilevelPooling.ClearFieldBreaks: `MultilevelPooling.ClearFieldBreak emptyString` - Resets field break information so new breaks can be assigned and Execute ran without having the set other properties.
- MultilevelPooling.CodesToDescriptions: `MLP.CodesToDescriptions ← showDescriptions` - Indicate if field code values or defined descriptions will appear in the pooling table result. Default is to show description.
- MultilevelPooling.Execute: `MultilevelPooling.Execute emptyString` - Produces a multilevel pooling table.
- MultilevelPooling.GetPoolingField: `MultilevelPooling.GetPoolingField emptyString ; MultilevelPooling.GetPoolingField delimiter` - Creates a Field object containing the field break values and/or range buckets separated by a ‘/’ or specified delimiter. Code mapping is disabled, so codes will populate the field, not descriptions.
- MultilevelPooling.GetPoolingIndexField: `MultilevelPooling.GetPoolingIndexField emptyString` - Creates a field object containing index numbers corresponding to the position of the Multilevel Pooling report output.
- MultilevelPooling.GetPoolingRecrodSet: Generates a MultiLevel Pooling RecordSet. Result contains an index field, MLP_INDEX, which begins at 1. If included, sub-total and grand total rows are marked as 0.
- MultilevelPooling.GrandTotal: `MultilevelPooling.GrandTotal ← include` - Specifies whether the final grand total row is included in the result table. Default is to show the value
- MultilevelPooling.Layout: `MultilevelPooling.Layout item` - A path to an existing Multilevel Pooling report, which is used for referencing predefined properties.
- MultilevelPooling.RecordSet: `MultilevelPooling.RecordSet ← rs` - The RecordSet property specifies a RecordSet object with data.
- MultilevelPooling.RunRTFReport: `MultilevelPooling.RunRTFReport emptyString` - Returns an RTFDocument object containing a multilevel pooling table.
- MultilevelPooling.RunRTFTable: `MultilevelPooling.RunRTFTable emptyString` - Create a RTFTable containing a multilevel pooling table, which can be modified and added to an RTFDocument object.
- MultilevelPooling.SetColStats: `MultilevelPooling.SetColStats colStatsItem ; MultilevelPooling.SetColStats colStatsObject` - Sets column statistics.
- MultilevelPooling.SetKeepZeroRow: `MultilevelPooling.SetKeepZeroRow flag` - Allow empty rows to be included in the Multilevel Pooing results.
- MultilevelPooling.SetTop: `MultilevelPooling.SetTop fieldName topNum weightField [otherLabel]` - Allows a field break to be arranged in a specific number of buckets based on most loan counts or weight of a based field.

## NameScrub
Takes a Name field and produces First Name, Last Name, Middle Name, and Suffix Fields.
- NameScrub.BaseFile: 
- NameScrub.CorpList: 
- NameScrub.GetPrefix: 
- NameScrub.Parse: This method takes a Field object and produces a RecordSet containing five fields, specifically, CONF, TITLE, FIRST, MIDDLE, LAST and SUFFIX. CONF is a numeric field; the remaining fields are text fields.
- NameScrub.PrefixList: 
- NameScrub.SuffixList: 
- NameScrub.TitleList: 
- NameScrub.WindowSize: 

## NameValueCollection
Stores an ordered collection of name and value pairs that can be added to, looked up by index or by name, replaced and removed.
- NameValueCollection.Add: Add an item to the collection. Method takes two right arguments. First is a CharString with the key name. Second can be any object that has the corresponding value.
- NameValueCollection.Count: Returns a Numeric object with count of items in the collection.
- NameValueCollection.Exists: Returns a Boolean object with the 1 if the name exists. Argument is a CharString.
- NameValueCollection.IndexOf: Returns a Numeric object with the index of an item name by name. Argument is a CharString. Index starts at zero.
- NameValueCollection.Item: Get an item value by index location. <br />Method takes a Numeric object argument.
- NameValueCollection.ItemByName: Get an item value by name. <br />Method takes a CharString object argument.
- NameValueCollection.Remove: Remove an item from the collection by index location. Argument is a Numeric<br /> object.
- NameValueCollection.RemoveByName: Remove an item from the collection. Argument is a CharString<br /> object.
- NameValueCollection.Replace: Replace an item in the collection by index. Method takes two right arguments. First is a Numeric with the key index. Second can be any object with the corresponding value.
- NameValueCollection.ReplaceByName: Replace an item in the collection by name. Method takes two right arguments. First is a CharString with the key name. Second can be any object with the corresponding value.

## Number
Obsolete: Use [Numeric](#Content/Scripting/Objects/Numeric/index)

## Numeric
Represents a single integer or float.
- Numeric.AbsVal: `Numeric.AbsVal emptyString` - Returns the absolute (unsigned) value of a number.
- Numeric.Ceiling: `Numeric.Ceiling emptyString` - Return the lowest integer greater than or equal to the current number.
- Numeric.Div: `Numeric.Div value` - Divide two numbers.
- Numeric.Divide: `Numeric.Divide value` - Divide two numbers.
- Numeric.Eq: `Numeric.Eq value` - Checks if values are equal.
- Numeric.Equal: `Numeric.Equal value` - Checks if values are equal.
- Numeric.Floor: `Numeric.Floor emptyString` - Return the highest integer lower than or equal to the current number.
- Numeric.Format: `Numeric.Format formatString` - Return value as a string formatted according to argument.
- Numeric.Ge: `Numeric.Ge value` - Greater than or equal to operator.
- Numeric.GenerateIndices: `Numeric.GenerateIndices start` - Generates a NumericList of N consecutive numbers for use in loops and iteration.
- Numeric.GetRandom: `Numeric.GetRandom emptyString` - Return a random number from 0 to the value of the current object. Current value must be 0 or a positive Integer. Random Float will be returned if the current value is zero.
- Numeric.Gt: `Numeric.Gt value` - Greater than operator.
- Numeric.Le: `Numeric.Le value` - Less than or equal to operator.
- Numeric.Lt: `Numeric.Lt value` - Less than operator.
- Numeric.Max: `Numeric.Max value` - Returns maximum of two values.
- Numeric.Min: `Numeric.Min value` - Returns minimum of two values.
- Numeric.Minus: `Numeric.Minus value` - Subtract two numbers.
- Numeric.Modulus: `Numeric.Modulus value` - Return the remainder of the number divided by the argument.
- Numeric.Ne: `Numeric.Ne value` - Checks if values are not equal.
- Numeric.Negate: `Numeric.Negate emptyString` - Negate the current value.
- Numeric.NotEqual: `Numeric.NotEqual value` - Checks if values are not equal.
- Numeric.Plus: `Numeric.Plus value` - Sum of two numbers.
- Numeric.Power: `Numeric.Power power` - Returns a number raised to a power.
- Numeric.Residue: `Numeric.Residue value` - Returns the remainder when the argument is divided into the object.
- Numeric.Show: `Numeric.Show emptyString` - Show value in a modal popup.
- Numeric.Times: `Numeric.Times value` - Product of two numbers.
- Numeric.ToString: `Numeric.ToString emptyString` - Returns a string representation of the value.
- Numeric.ZDiv: `Numeric.ZDiv value` - Divide two numbers allowing division by zero. Divide by zero returns a zero.
- Numeric.ZDivide: `Numeric.ZDivide value` - Divide two numbers allowing division by zero. Divide by zero returns a zero.

## NumericList
Manages a list of numbers.
- NumericList.Add: `NumericList.Add num` - Add a new number to the end of the NumericList. Returns a Numeric object with the position (index) of the new item.
- NumericList.AllIn: `NumericList.AllIn numericList` - Check if all numbers in the argument NumericList exist in the current NumericList.
- NumericList.Average: `NumericList.Average emptyString` - Return the average (mean) of all numbers in the NumericList.
- NumericList.Cat: `NumericList.Cat numericList` - Concatenate two NumericLists, returning a new NumericList with values from both.
- NumericList.Count: `NumericList.Count emptyString` - Count the number of items in the NumericList.
- NumericList.Drop: `NumericList.Drop count` - Create a new NumericList without the first N numbers. If a negative number is provided, numbers will be dropped from the end.
- NumericList.Exists: `NumericList.Exists num` - Check if a number exists in the list.
- NumericList.High: `NumericList.High emptyString` - Return a Numeric object with the highest (maximum) value.
- NumericList.IndexOf: `NumericList.IndexOf num` - Return the zero-based index of the first occurrence of a number in the NumericList. If the number does not exist, returns the count of the NumericList.
- NumericList.InsertAt: `NumericList.InsertAt num index` - Insert a number at a specific position (zero-based index) in the NumericList, returning a new NumericList.
- NumericList.Item: `NumericList.Item index` - Returns a Numeric object containing the Nth number (zero-based index).
- NumericList.Low: `NumericList.Low emptyString` - Return a Numeric object with the lowest (minimum) value.
- NumericList.Median: `NumericList.Median emptyString` - Return the median value of all numbers in the NumericList.
- NumericList.Mode: `NumericList.Mode emptyString` - Return the mode (most frequently occurring value) of the NumericList.
- NumericList.NoneIn: `NumericList.NoneIn numericList` - Check if none of the numbers in the argument NumericList exist in the current NumericList.
- NumericList.NonZeroWeightedAverage: `NumericList.NonZeroWeightedAverage weights` - Return the weighted average value, excluding zero values. The argument must be a NumericList containing weights.
- NumericList.Remove: `NumericList.Remove index` - Returns a new NumericList without the item.
- NumericList.Replicate: `NumericList.Replicate num` - Return a new NumericList with the argument value replicated by the sum of values in the current NumericList.
- NumericList.SetItem: `NumericList.SetItem index num` - Replace a number at a specific position (zero-based index) in the NumericList.
- NumericList.Show: `NumericList.Show text` - Display the NumericList in a modal form. When running a script, execution will pause until the form is closed by the user.
- NumericList.Skew: `NumericList.Skew emptyString` - Return the skewness (measure of asymmetry) of the NumericList values.
- NumericList.SomeIn: `NumericList.SomeIn numericList` - Check if any of the numbers in the argument NumericList exist in the current NumericList.
- NumericList.StandardDeviation: `NumericList.StandardDeviation emptyString` - Return the standard deviation of all numbers in the NumericList.
- NumericList.Take: `NumericList.Take count` - Create a new NumericList with the first N numbers.
- NumericList.ToCollection: `NumericList.ToCollection emptyString` - Convert the NumericList to a Collection of Numeric objects.
- NumericList.ToField: `NumericList.ToField emptyString` - Convert the NumericList to a Field object.
- NumericList.ToStringList: `NumericList.ToStringList emptyString` - Convert the NumericList to a StringList object with a text item for each number.
- NumericList.Total: `NumericList.Total emptyString` - Return the sum of all numbers in the NumericList.
- NumericList.Unique: `NumericList.Unique emptyString` - Return a new NumericList with only unique values (duplicates removed).
- NumericList.WeightedAverage: `NumericList.WeightedAverage weights` - Return the weighted average value. The argument must be a NumericList containing weights.

## PortOp
The Portfolio Optimization Object (PortOp) is used to select an optimal portfolio of loans from a RecordSet.

## Pricing
The pricing object obtains pricing information from a series of cash flows.

## PropertySpace
Generic object used to store runtime generated values.
- PropertySpace.GetPropertyList: `PropertySpace.GetPropertyList emptyString` - Get list of current properties

## Range
Group a field into specific-sized buckets. After setting required properties and running ApplyRange method, 2 properties are created; BucketLabel and BucketIndex. Range object applies only to a numeric or date field.
- Range.ApplyRange: `Range.ApplyRange emptyString` - Apply ranging to a specified field. By default, the argument to the method is an empty string. However, if supplied, the argument must be a field object.
- Range.BucketCount: `Range.BucketCount emptyString` - Count number of buckets in a range.
- Range.BucketIndex: `Range.BucketIndex` - Read-only property in form of a Field object, generated after running Range.ApplyRange method. It contains range index numbers mapping each field value to the appropriate bucket listed in BucketLabels
- Range.BucketLabel: `Range.BucketLabel` - Read-only property in form of a Field object, generated after running Range.ApplyRange method. It contains range bucket labels.
- Range.DateFormatCode: `Range.DateFormatCode ← codeNumber` - Specify format for date range bucket labels. By default, date format is set to 0.
- Range.Descending: `Range.Descending ← sortDown` - Define the order of range buckets. The property is set to 0 by default for the range buckets to appear in ascending order.
- Range.DisplayActualMinMax: `Range.DisplayActualMinMax ← showRealMinMax` - Specify the actual lowest and highest field values to be displayed on the range bucket labels instead of LowerLimit and UpperLimit properties.
- Range.Field: `Range.Field ← fieldObj` - The Field property specifies a Field object.
- Range.FormatString: `Range.FormatString ← fmtStr` - Define a format string for displaying field values on the BucketLabel.
- Range.FromToDec: `Range.FromToDec ← fromTo` - Define the decorative text between lower bounds and upper bounds in range bucket labels. The value is '-' by default.
- Range.GetBucketLabels: `Range.GetBucketLabels emptyString` - Generate a RecordSet object containing 3 fields:
- Range.GetFieldRangeItem: `Range.FromFieldRangeItem fieldRangeItem` - Returns a Range object instance with preoperties retrieved from a speicific Field Range CAS item. This method does not set Range.Field property.
- Range.HighEndDec: `Range.HighEndDec ← highEndText` - Define the decorative text in the highest bucket of the range bucket labels. The value is '>=' by default.
- Range.HighEndPrefix: `Range.HighEndPrefix ← decPrefix` - Specify whether the decorative text appears before or after the highest bucket label. The value is 1 by default.
- Range.IncludeBound: `Range.IncludeBound ← bound` - Specify how bounds in buckets are handled in a range.
- Range.Increment: `Range.Increment ← bucketSize ; Range.Increment ← breakpoints` - Specifies the bucket size in the range. If Increment is set to a single number, a field will be grouped into equal-sized buckets from starting point to the ending point.
- Range.LowEndDec: `Range.LowEndDec ← lowEndText` - Define the decorative text in the lowest bucket of the range bucket labels. The value is '<=' by default.
- Range.LowEndPrefix: `Range.LowEndPrefix ← decPrefix` - Specify whether the decorative text appears before or after the lowest bucket label. The value is 1 by default.
- Range.LowerBoundByIndex: `Range.LowerBoundByIndex index` - Get a lower bound value at a specific bucket. This method can only be called after running Range.ApplyRange method.
- Range.LowerLimit: `Range.LowerLimit ← startPoint` - Specify the starting point of the range. The numeric value for this property should be lower than the ending point of the range. If not specified, Range object uses the lowest value of the range field.
- Range.RangeType: `Range.RangeType` - Read-only property that specifies the range type; numeric or date range. This property is generated after running ApplyRange method.
- Range.UpperBoundByIndex: `Range.UpperBoundByIndex index` - Get an upper bound value at a specific bucket. This method can only be called after running Range.ApplyRange method.
- Range.UpperLimit: `Range.UpperLimit ← endPoint` - Specify the ending point of the range. The numeric value for this property should be higher than the starting point of the range. If not specified, Range object uses the highest value of the range field.

## Record
Manages and manipulates an individual RecordSet record.
- Record.GetCodeDescription: Returns the code description from a code. The argument is composed of two items. The first item is a field name or a code table name. The second item is a code value, which may be text or numeric.
- Record.GetField2: `Record.GetField2 fieldName` - When applied to a Record object, the GetField2 method takes a CharString object containing the name of a field as its argument and returns a DateStamp, CharString or Numeric object depending on the field's data type.
- Record.GetFields: Returns a new Record containing the fields specified in the argument. Where R is an existing Record object.
- Record.Match: The Match method compares the value of two Record objects. It returns a B value of 1 or 0
- Record.MatchingFields: Returns a StringList containing the names of fields that contain the same value in the argument R object.
- Record.NonMatchingFields: Returns a StringList containing the names of fields that contain different values in the argument Record object
- Record.Save: 
- Record.SetField: When applied to a Record object, the SetField method takes the name of a field as its first argument and then the value of the field or an object as the second argument.
- Record.Show: The Show method display details and data for the record. It uses a RecordSet.Show method for displaying the result.
- Record.ToCollection: Returns a Collection of CharString, Numeric and DateStamp objects.
- Record.ToFormattedStringList: Returns a StringList object from a Record object. All of the items in the StringList will retain their formatting from the Record object. Where
- Record.ToNumericList: `Record.ToNumericList emptyString` - Returns a NumericList object from a Record.
- Record.ToRecordSet: Returns a one row RecordSet object from a Record object.
- Record.ToStringList: `Record.ToStringList emptyString` - Creates a StringList object with a item for each field in the Record.

## RecordSet
A RecordSet represents a full virtual CAS file in memory. When you load a CAS file, its main data table, items, layouts, and other stored objects are all part of the RecordSet.
- RecordSet.AddColumn: `RecordSet.AddColumn newField` - Add a new column to a RecordSet without regard to a Key Field. It is most useful when adding a column to an empty RecordSet.
- RecordSet.AddDateField: `RecordSet.AddDateField fieldName value` - Adds a new date field, or overwrites an existing date field, to a RecordSet
- RecordSet.AddField: `RecordSet.AddField field ; RecordSet.AddField name field ; RecordSet.AddField name expression` - Add or overwrite a field in a RecordSet.
- RecordSet.AddFieldCodes: `RecordSet.AddFieldCodes name description codes ; RecordSet.AddFieldCodes name recordSet` - Add field codes and description to a RecordSet. The argument to this method requires 2 or 3 items:
- RecordSet.AddFieldsFromDictionary: Pad the current RecordSet with fields that exist in a Data Dictionary of a different RecordSet. Argument is a RecordSet object.
- RecordSet.AddFieldsFromReference: Pad the current RecordSet with fields that exist in the Data Reference of a different RecordSet. Arguemnt is a RecordSet object.
- RecordSet.AddNewFields: `RecordSet.AddNewFields rs` - Adds new fields "in-place" to the instance RecordsSet. Row comparison is based on the Key property of each RecordSet.
- RecordSet.AddNewRecords: `RecordSet.AddNewRecords rs` - Adds new records "in-place" to the instance RecordsSet. Row comparison is based on the Key property of each RecordSet.
- RecordSet.AddNumericField: `RecordSet.AddNumericField fieldName value` - Adds a new numeric field, or overwrites an existing numeric field, to a RecordSet
- RecordSet.AddSurrogateID: This method adds a numeric field to the RecordSet containing the row number for each row, starting at 0. It can be used to uniquely identify each row.
- RecordSet.AddTextField: `RecordSet.AddTextField fieldName value` - Adds a new text field, or overwrites an existing text field, to a RecordSet
- RecordSet.AppendFieldNames: Rename field(s) by adding text to the beginning or end of each field name.
- RecordSet.Catenate: `RecordSet.Catenate rs` - Use `Catenate` to append the records from one RecordSet after those in another. It returns a new RecordSet and leaves both originals unchanged.
- RecordSet.ChangeTypeToModList: 
- RecordSet.CodesToDescriptions: Changes the field codes within a Record Set to the field descriptions listed in the Field Codes table.
- RecordSet.ComputePayHistory: Computes a character-based payment history column from a paydown table containing multiple rows per loan number.
- RecordSet.CopyDataFrom: Copies data and dictionary from the argument RecordSet into the instance RecordSet, overwriting the data in X. For example, to copy the data from Y into X:
- RecordSet.DeleteFields: `RecordSet.DeleteFields fieldList` - Deletes one or more fields.
- RecordSet.Display: `RecordSet.Display Title Selection ColumnList ShowFlag` - Displays the RecordSet in a form with the specified title, selection, and column list.
- RecordSet.DropColumns: `RecordSet.DropColumns count` - Drop fields from a RecordSet.
- RecordSet.DropRows: `RecordSet.DropRows count` - Drop records from a Recordset
- RecordSet.Evaluate: <b><font color="red">OBSOLETE: Please use RecordSet.Execute instead.</font></b>
- RecordSet.Execute: The Execute method is used to execute CAS expressions on a RecordSet. The result may be a Numeric, CharString, or Field object, depending on the type of expression.
- RecordSet.FieldExists: `RecordSet.FieldExists fieldName` - Check if field exists.
- RecordSet.FileName: When instantiating a RecordSet from a CAS file using the Open method, the FileName property is set to the file path.
- RecordSet.FixFieldNames: `RecordSet.FixFieldNames emptyString` - Remove field name trailing blank characters introduced through operations on the current RecordSet. Method modifies RecordSet instance in-place.
- RecordSet.FlagMatchingRecords: General
- RecordSet.GenerateBusDaysDiff: `RecordSet.GenerateBusDaysDiff StartDate EndDate Calendar` - Generates an Excel workbook showing the business day differences between two date fields.
- RecordSet.GetCalcTable: `RecordSet.GetCalcTable tableName` - Retrieve a Calculation Table from the current RecordSet.
- RecordSet.GetCodeDescription: `RecordSet.GetCodeDescription item code` - Returns the code description from a code.
- RecordSet.GetCurrentFile: When used with a new RecordSet Object, uses the current CAS file as the Record Set.
- RecordSet.GetDataDictionary: `RecordSet.GetDataHashMap emptyString` - Returns the Data HashMap.
- RecordSet.GetDataReference: `RecordSet.GetDataReference emptyString` - Returns the Data Reference.
- RecordSet.GetDataTable: `RecordSet.GetDataTable tableName` - Retrieve a Data Table from the current RecordSet. The result will be a three item Collection object.
- RecordSet.GetField: `RecordSet.GetField name` - When applied to a RecordSet object, the GetField method takes the name of a field as its argument and returns a Field object.
- RecordSet.GetFieldCodes: `RecordSet.GetFieldCodes emptyString` - Returns the Field Codes for the file.
- RecordSet.GetFieldCount: `RecordSet.GetFieldCount emptyString` - Get the number fields in the RecordSet.
- RecordSet.GetFieldDescriptions: `RecordSet.GetFieldDescriptions emptyString` - Returns descriptions for all fields.
- RecordSet.GetFieldFormats: `RecordSet.GetFieldFormats emptyString` - Get list of all field format strings in the RecordSet.
- RecordSet.GetFieldIndex: `RecordSet.GetFieldIndex fieldName` - Get index of a field in a RecordSet.
- RecordSet.GetFieldListAllAlike: `RecordSet.GetFieldListAllAlike emptyString` - Returns a list of fields where values are identical for the whole column.
- RecordSet.GetFieldListAllEqual: `RecordSet.GetFieldListAllEqual value option` - Returns a list of fields where all rows match a specific value. Numeric tolerance and case-sensitivity can be defined.
- RecordSet.GetFieldNames: `RecordSet.GetFieldNames emptyString` - Get list of all field names in the RecordSet.
- RecordSet.GetFieldTypes: `RecordSet.GetFieldTypes emptyString` - Get data type for all fields.
- RecordSet.GetFileNotes: `RecordSet.GetFieldTypes emptyString` - Get file notes.
- RecordSet.GetFormatString: `RecordSet.GetFormatString fieldName` - Get the format string of a field.
- RecordSet.GetItem: `RecordSet.GetItem path` - Returns an item from the selected RecordSet. It is often used to set the properties of an Import, Export and other CAS objects.
- RecordSet.GetItemFieldUsage: `RecordSet.GetItemFieldUsage item output` - Returns field usage details for CAS Report items.
- RecordSet.GetKey: `RecordSet.GetKey emptyString` - Get Key property of the RecordSet.
- RecordSet.GetPageSetupProp: Retrieve basic properties of a CAS Page Setup object. Method takes two arguments
- RecordSet.GetPartition: Returns a RecordSet with parition details. Object contains three fields: ONOFF, EXP and DESC.
- RecordSet.GetRecordByIndex: `RecordSet.GetRecordByIndex index` - The GetRecordByIndex method returns a Record object from a RecordSet , based on a numeric index value. The argument to this method is a number representing the index value of the record you want to return.
- RecordSet.GetSelectionProperties: `RecordSet.GetSelectionProperties emptyString` - Return a PropertySpace
- RecordSet.GetSelectionStatements: `RecordSet.GetSelectionStatements emptyString` - Get global selection criteria select statements.
- RecordSet.HeaderRow: `value ← RecordSet.HeaderRow` - The HeaderRow property contains a StringList with the displayed text values from the header row when a RecordSet is created from an Excel range using ExcelFile.Get or ExcelFile.GetRecordSet methods.
- RecordSet.Intersection: `RecordSet.Intersection rs` - Intersection method takes a second RecordSet as its argument to produce a RecordSet as its result. The resulting RecordSet is composed of records that occur in both X and Y.
- RecordSet.JoinIndex: Computes an index field that may be used to join information from two RecordSets.
- RecordSet.JoinInPlace: `RecordSet.JoinInPlace rs` - Method takes a RecordSet as its argument and joins the records from the argument to the current RecordSet.
- RecordSet.Key: The Key property specifies the name of the Key field. The Key property is most often specified by the programmer after a RecordSet is created, for the purpose of joins using the Join or JoinInPlace method.
- RecordSet.MatchingRecordCount: Computes the number of matching records between two RecordSet objects, based on the Key property of each RecordSet.
- RecordSet.MergePayHistory: The argument is composed of 3 items:
- RecordSet.Name: The Name property specifies the name of the RecordSet. When instantiating a RecordSet from a CAS file using the Open method, the Name property is set to the short name of the file without the .cas extension.
- RecordSet.Open: When applied to a RecordSet, the Open method instantiates the data in a CAS file into the RecordSet. Any existing data in the RecordSet is overwritten.
- RecordSet.ReadOnly: A Boolean property. Makes the relevant object read-only.
- RecordSet.RefreshDictionaryFromReference: The argument to this method is a RecordSet. There is no result.
- RecordSet.RenameField: `RecordSet.RenameField oldName newName` - Renames a field in a RecordSet.
- RecordSet.Replicate: The Replicate method replicates the rows of the RecordSet in-place based on a replication field and returns a corresponding sequence number field in index-origin zero.
- RecordSet.Reverse: RS.Reverse '' Reverse re-orders the records in RS from:
- RecordSet.ReverseColumns: RS.ReverseColumns '' Reverse re-orders the columns in RS from:
- RecordSet.RowCount: `RecordSet.RowCount emptyString` - Returns a Numeric object containing the number of records in the RecordSet.
- RecordSet.RunCalcs: `RecordSet.RunCalcs item` - This method is used to run a CAS Calculation Set on the current RecordSet.
- RecordSet.RunCalcSet: <p style="color:#FF0000;font-weight: bold;">This method has been deprecated. Please use RunCalcs.</p>
- RecordSet.RunCalcTable: This method execute a Calculation Table, and returns a Field object.
- RecordSet.RunCASReport: `RecordSet.RunCASReport itemObject outputType [editsDetails]` - Run existing CAS report objects into any of the supported output formats:
- RecordSet.RunReport: <b><font size="3">This method has been superceeded by RunCASReport.</font></b><br/><br/><br/>
- RecordSet.Save: `RecordSet.Save emptyString` - save the RecordSet back to the disk as a CAS file, using the RecordSet.FileName property value. The original file will be overwritten if it exists.
- RecordSet.SaveAs: This method saves as a CAS file
- RecordSet.SaveAsCSV: `RecordSet.SaveAsCSV fileName [useTitles [appendToFile [delimiter]]]` - Save RecordSet as a CSV (comma separated variable) file.
- RecordSet.SaveAsFormattedCSV: `RecordSet.SaveAsFormattedCSV fileName [useTitles]` - Save RecordSet as a CSV (comma separated variable) file with formatted numeric values.
- RecordSet.ScatterPointIndex: Create a new field with X - Y value of the RecordSet. Method takes two Numeric arguments. Row / Column
- RecordSet.Select: `RecordSet.Select selection fields` - Get a copy of the RecordSet containing a subset of data.
- RecordSet.SelectInPlace: Same as Select method, but the method does the selection "in-place" rather than returning a new object.
- RecordSet.SetAsDate: `RecordSet.SetAsDate fieldName` - Changes the type of a field from numeric to date. The field values must by numeric integers in the form YYYYMMDD.
- RecordSet.SetCurrentFile: `RecordSet.SetCurrentFile ''` - Overwrite the current session CAS file with the data from the RecordSet. The current file will not be automatically saved, and SetCurrentFile does not overwrite CAS items.
- RecordSet.SetFieldDescription: `RecordSet.SetFieldDescription fieldName desc` - Sets the field description of a field in a RecordSet.
- RecordSet.SetFieldTitle: `RecordSet.SetFieldTitle fieldName title` - Sets the field title of a field in a RecordSet.
- RecordSet.SetFileNotes: `RecordSet.SetFileNotes notes` - Sets the file notes.
- RecordSet.SetFormatString: `RecordSet.SetFormatString fieldName formatString` - Sets the format string of a field in a RecordSet.
- RecordSet.SetKey: `RecordSet.SetKey key` - Set Key property of the RecordSet. Method checks for valid field name syntax.
- RecordSet.SetPageSetupProp: `RecordSEt.SetPageSetupProp name prop value` - Set the basic properties of a CAS Page Setup object. Method takes three arguments
- RecordSet.SetReportPartition: `RecordSet.SetReportPartition partition overlap` - Define a partition for RecordSet.RunCASReport results.
- RecordSet.SetTemplate: `RecordSet.SetTemplate rs` - The SetTemplate method takes a RecordSet or CasItems object, or a file name, as its argument and copies in the CAS items to the current RecordSet. For example, to copy all of the CAS items from RecordSet Q into P:
- RecordSet.Show: `RecordSet.Show label` - Show records in a modal popup.
- RecordSet.SortColumns: `RecordSet.SortColumns sortBy` - This method re-orders the columns or fields of a RecordSet.
- RecordSet.SortDown: `RecordSet.SortDown name` - Sorts a RecordSet by particular field in descending order. For example, to sort by current balance:
- RecordSet.SortUp: `RecordSet.SortUp name` - Sorts a RecordSet by particular field in ascending order. For example, to sort by current balance:
- RecordSet.Spline: Calculates a cubic spline using the Field as input. The RecordSet contains Spline interpolant values which correspond to each value in the NumericList.
- RecordSet.TakeColumns: `RecordSet.TakeColumns count` - Z is a RecordSet containing the first Y columns of X if Y is positive, or the last Y columns of X if Y is negative.
- RecordSet.TakeRows: `RecordSet.TakeRows count` - Z is a RecordSet containing the first Y rows of X if Y is positive, or the last Y rows of X if Y is negative.
- RecordSet.ToRecordCollection: Returns a collection of Record objects, once for each record in the RecordSet.
- RecordSet.TransformTimeSeries: `RecordSet.TransformTimeSeries fieldBreak convertFields` - Create a new RecordSet with data transposed from time-series.
- RecordSet.TransformTranspose: `RecordSet.TransformTranspose fieldList` - Creates a new RecordSet with the data transposed.
- RecordSet.TransformVertical: `RecordSet.TransformVertical fieldList` - Create a new RecordSet with the data converted into vertical format.
- RecordSet.Union: `RecordSet.Union data` - The method returns a RecordSet composed of all the records in the current RecordSet, as well as the records in another RecordSet that are not found in the calling RecordSet.
- RecordSet.Unique: `RecordSet.Unique emptyString` - Return a unique set of records based on RecordSet.Key field values. First occurrence is used when duplicates are found.
- RecordSet.UpdateFields: `RecordSet.UpdateFields records [option]` - Updates all matching fields, with the same name and type, "in-place" from another RecordSet. Row comparison is based on the RecordSet.Key property.
- RecordSet.VLookUp: `RecordSet.VLookup domain rangeKey [rangeLookup]` - Creates a new field from another field object whose values are indexed into the field named in the Key property.
- RecordSet.Without: `RecordSet.Without rs` - Method takes a second RecordSet as its argument and produces a RecordSet as its result. The resulting RecordSet contains records in X excluding those that occur in Y.

## Regress
The Regress Object defines linear multiple regression analysis on a RecordSet.
- Regress.Analyze: The Analyze method will calculate the price given yield or the yield given price of a series of cash flows. In addition it will calculate various other bond measurements including Duration, Convexity, Average Life, Half...
- Regress.ANOVA: 
- Regress.Coefficients: 
- Regress.DurbinWatson: 
- Regress.LowerBound: 
- Regress.Mean: 
- Regress.ParameterEstimates: 
- Regress.Predictor: 
- Regress.Regress: 
- Regress.RSquared: 
- Regress.Show: The Show method displays the object in a modal form. When running a script, the show method will pause execution of the script unit the form is closed by the user.
- Regress.UpperBound: 

## Report
Represents a report for printing, viewing, and saving.
- Report.HTML: `htmlContent ← Report.HTML` - HTML content of the report, stored as a `CharString` object. Use the `IsHTML` property to check if the report is in HTML format if you are not certain about the output.
- Report.IsHTML: `isHtml ← Report.IsHTML` - Indicates whether the report is in HTML format. Returns a Boolean object that is true if the report is HTML, and false otherwise.
- Report.Print: 
- Report.RecordSet: The RecordSet property specifies a RecordSet object.
- Report.ReportOutputType: A CharString object. The value contains the output type of the report. It can be HTML, PDF, or EXCEL.
- Report.ReportPath: A CharString object. Contains the path to the temporary report file. This path should only be considered valid during the execution of the script.
- Report.ReportType: Returns the type of CAS report that was executed (Table Report, Frequency, MLP, etc.). This property will be a CharString object if the Report was generated using the RunCASReport method.
- Report.RTFColumnWidths: This property specifies a list of column widths for a table report. It is used when the report is passed to the RTFDocument.Add method.
- Report.SaveAs: This method saves the report file. Make sure the correct file extension is used for the report output type.
- Report.Show: The Show method displays the report in the default viewer for the report type.
- Report.ToRTFTable: This method returns an RTFTable object, or, in the case of a table report, a Collection of RTFTable objects.

## Result
Provides information about the success or failure of running a method.
- Result.Code: 
- Result.Data: 
- Result.ErrorCode: 
- Result.ErrorMessage: 
- Result.Message: 

## RTFBox
Places a box with text on an RTF document.
- RTFBox.Abslock: 
- RTFBox.Absnooverlp: 
- RTFBox.Colour: 
- RTFBox.Hposn: 
- RTFBox.Overlay: 
- RTFBox.Pad: 
- RTFBox.Pen: 
- RTFBox.RTFText: 
- RTFBox.Separation: 
- RTFBox.Shade: 
- RTFBox.Size: The Size property specifies the size of the Wizard in pixels.
- RTFBox.Vposn: 
- RTFBox.Wrap: 

## RTFDocument
Creates presentation quality Rich Text Format (RTF) documents, suitable for use with MS Word.
- RTFDocument.AddBox: 
- RTFDocument.AddFooter: 
- RTFDocument.AddHeader: 
- RTFDocument.AddPageBreak: 
- RTFDocument.AddPara: 
- RTFDocument.AddPicture: 
- RTFDocument.AddSectionBreak: 
- RTFDocument.AddTable: 
- RTFDocument.Author: 
- RTFDocument.Company: 
- RTFDocument.SaveAs: This method saves the file under a new name.
- RTFDocument.SetPageLayout: 
- RTFDocument.Show: The Show method displays the object in a modal form. When running a script, the show method will pause execution of the script unit the form is closed by the user.
- RTFDocument.Subject: The Subject property specifies the subject line of the email.
- RTFDocument.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...

## RTFFooter
Specifies document footer for an RTFDocument object.
- RTFFooter.Add: The Add method adds a CharString object to the footer.
- RTFFooter.AddFromPageSetup: 
- RTFFooter.AddPara: 
- RTFFooter.AddPicture: 
- RTFFooter.Show: The Show method displays the object in a modal form. When running a script, the show method will pause execution of the script unit the form is closed by the user.

## RTFHeader
Specifies a document header for an RTFDocument object.
- RTFHeader.Add: The Add method adds a CharString object to the header.
- RTFHeader.AddFromPageSetup: 
- RTFHeader.AddPara: 
- RTFHeader.AddPicture: 

## RTFPageLayout
Specifies page layout parameters for an RTF document.
- RTFPageLayout.Columns: 
- RTFPageLayout.ColumnSpacing: Specifies the spacing in inches between columns
- RTFPageLayout.Margins: 
- RTFPageLayout.Offsets: 
- RTFPageLayout.Orientation: 
- RTFPageLayout.PageSize: 
- RTFPageLayout.PgnRestart: 
- RTFPageLayout.PgnStartsAt: 

## RTFParagraph
Constructs paragraphs for RTF documents..
- RTFParagraph.Add: The Add method adds a CharString object to the paragraph.
- RTFParagraph.AddCenter: This method adds centered text to the paragraph:
- RTFParagraph.AddNewLine: This method adds text on a new line to the paragraph:
- RTFParagraph.AddPageNumber: 
- RTFParagraph.AddRight: This method adds right aligned text to the paragraph:
- RTFParagraph.AddSpace: 
- RTFParagraph.Bold: 
- RTFParagraph.Border: 
- RTFParagraph.Capitalize: 
- RTFParagraph.Embolden: This method marks up a CharString as bold, and returns a new CharString object. It is used for inline styling. For example, if P is an RTFParagraph, then:
- RTFParagraph.Emboss: 
- RTFParagraph.Engrave: 
- RTFParagraph.Italic: 
- RTFParagraph.Italicize: This method marks up a CharString as italic, and returns a new CharString object. It is used for inline styling. For example, if P is an RTFParagraph, then:
- RTFParagraph.KeepIntact: 
- RTFParagraph.KeepWithNext: 
- RTFParagraph.LineBreak: 
- RTFParagraph.NewLine: This method marks up a CharString with a new line, and returns a new CharString object. It is used for inline styling. For example, if P is an RTFParagraph , then:
- RTFParagraph.Outline: 
- RTFParagraph.PageNumber: 
- RTFParagraph.SetTab: .
- RTFParagraph.Shading: 
- RTFParagraph.Shadow: 
- RTFParagraph.Show: The Show method displays the object in a modal form. When running a script, the show method will pause execution of the script unit the form is closed by the user.
- RTFParagraph.Size: This method specifies the font size for in-line styling. For example, to add some text to a paragraph in a 22 point size:
- RTFParagraph.Style: 
- RTFParagraph.Subscript: This method styles text as a subscript.
- RTFParagraph.Superscript: This method styles text as a superscript.
- RTFParagraph.Tab: 
- RTFParagraph.Tabs: 
- RTFParagraph.Underline: 
- RTFParagraph.Underlined: 

## RTFPicture
Add a PNG image to the RTFDocument

## RTFStyle
Represents a paragraph style.
- RTFStyle.After: 
- RTFStyle.Alignment: 
- RTFStyle.Before: 
- RTFStyle.Bold: 
- RTFStyle.FontName: 
- RTFStyle.FontSize: 
- RTFStyle.Italic: 
- RTFStyle.KeepIntact: 
- RTFStyle.KeepWithNext: 
- RTFStyle.Margins: 
- RTFStyle.StyleName: 

## RTFStyleSheet
Maintains a collection of styles.
- RTFStyleSheet.AddStyle: 
- RTFStyleSheet.Styles: 

## RTFTable
Constructs RTF tables, for use with the AddTable method of the RTFDocument object.
- RTFTable.Alignment: 
- RTFTable.BorderColor: 
- RTFTable.BottomBorderColor: 
- RTFTable.BottomBorderWidth: 
- RTFTable.Box: 
- RTFTable.ColumnCount: 
- RTFTable.HeadingRows: 
- RTFTable.KeepWithNextRow: 
- RTFTable.LeftBorderColor: 
- RTFTable.LeftBorderWidth: 
- RTFTable.PutRTFTable: 
- RTFTable.RowCount: Returns a Numeric object containing the number of records in the RecordSet.
- RTFTable.SetAlignment: 
- RTFTable.SetAltRowShading: 
- RTFTable.SetBorderWidth: 
- RTFTable.SetBottomBorderWidth: 
- RTFTable.SetCellAlignment: 
- RTFTable.SetCellPicture: 
- RTFTable.SetCellStyle: 
- RTFTable.SetCellValue: For an RTFTable object, the SetCellValue sets the value of cell. For example, to set the value of the 2nd row and 4th column:
- RTFTable.SetCellWidth: 
- RTFTable.SetLeftBorderWidth: 
- RTFTable.SetShading: 
- RTFTable.SetSpaceAbove: 
- RTFTable.SetSpaceBelow: 
- RTFTable.SetStyle: 
- RTFTable.SetTopBorderWidth: 
- RTFTable.SetValues: 
- RTFTable.SetVerticalAlignment: Sets vertical alignment of text in a cell. Values may be 'T' for top (the default), 'C' for center, or 'B' for bottom. Header row cells are always bottom aligned.
- RTFTable.SetWidth: 
- RTFTable.Shading: 
- RTFTable.Show: The Show method displays the object in a modal form. When running a script, the show method will pause execution of the script unit the form is closed by the user.
- RTFTable.SpaceAbove: 
- RTFTable.SpaceBelow: 
- RTFTable.Style: 
- RTFTable.TableAlignment: The TableAlignment property specifies the alignment of the entire table within the column or page. It may be 'Left' 'Right' or 'Center'. The default value is 'Left'.
- RTFTable.TableSpaceBelow: This property controls weather or not an empty paragraph is added to the bottom of the table for spacing. It defaults to 1, which adds an empty paragraph.
- RTFTable.TopBorderColor: 
- RTFTable.TopBorderWidth: 
- RTFTable.Width: 

## Sampling
Allows the user to perform statistically valid sampling from a record set.
- Sampling.Confidence: The Confidence Property is a number between 0 and 100 representing a confidence level associated with a sample size. The default value is 95%. In general the higher the confidence level, the larger the sample required.
- Sampling.Error: For the PortOp object, the Error property indicates the overall Error tolerance permitted.
- Sampling.Population: `Sampling.Population ← records` - The Population property is a RecordSet object containing records from which to sample.
- Sampling.PopulationSize: PopulationSize is a read-only property that represents the number of records in the Population RecordSet.
- Sampling.Proportion: The Proportion property indicates the estimated proportion of loans in the sample that contain an error. It is used in calculating the sample size.
- Sampling.Random: `Sampling.Random emptyString ; Sampling.Random sampleSize ; Sampling.Random tarket Weight` - This method is used to generate a random sample of records from a Population RecordSet.
- Sampling.RandomPct: `Sampling.RandomPct percentage [weight]` - Generate a random sample of records from a RecordSet.
- Sampling.SampleSize: SampleSize is a read-only property that represents the number of records in the Sample RecordSet.
- Sampling.SelectionField: The SelectionField property is a Field Object containing a Boolean Field consisting of 1's and 0's. It is created by the Random and the RandPct Methods.

## ScrubSheet
Object description
- ScrubSheet.FormLayout: 
- ScrubSheet.RecordSet: The RecordSet property specifies a RecordSet object.

## Select
Specifies a subset of rows and columns from a RecordSet.
- Select.AddFields: The AddFields method adds a list of field names to the Fields property. The argument to this method must a simple string, CharString object or String object, whose value is field names separated by commas
- Select.AddSelStatement: The AddSelStatement method may take a literal string or a Field object as its argument.
- Select.AndExecute: The AndExecute method takes a RecordSet as its argument, and returns a RecordSet with the specified records and fields as its result.
- Select.Fields: The Fields property specifies the fields to be selected. It may be specified directly, or appended to via the AddFields method.
- Select.Forgiving: If the Forgiving property is set to a Boolean 0 (the default), an error is signaled if any fields in the Fields property are not found.
- Select.OrExecute: The OrExecute method takes a RecordSet as its argument, and returns a RecordSet with the specified records and fields as its result.
- Select.SelStatements: The SelStatements property specifies one or more selection statements. It may be specified directly or appended to via the AddSelStatement method. Takes a literal string or a Field object as its argument.

## Shell
Runs various operating system commands.
- Shell.CMD: `Shell.CMD command` - Executes a shell command and returns the output as a StringList.
- Shell.Command: `Shell.Command cmd` - Run an operating system command.
- Shell.ComputeFileChecksumSHA256: `Shell.ComputeFileChecksumSHA256 filePath` - Compute a SHA256 checksum for a file and return the hash as a hex string.
- Shell.CopyFile: `Shell.CopyFile origPath newPath` - Copy a file to a new location. The file will be overwritten if it exists.
- Shell.CopyFolder: `Shell.CopyFolder origPath newPath` - Copy a directory folder to a new location. The method takes two arguments. The folder will be overwritten if it exists.
- Shell.CreateFolder: `Shell.CreateFolder folderPath` - Create a new folder. If it already exists, do nothing.
- Shell.CreatePath: `Shell.CreatePath folderPath` - Create a folder in a directory that doesn't exist. The method will create all necessary folders to create the complete path.
- Shell.DeleteFile: `Shell.DeleteFile filePath` - Delete a file.
- Shell.DeleteFolder: `Shell.DeleteFolder folderPath` - Delete a folder.
- Shell.ExecuteScript: `Shell.ExecuteScript script payload` - Execute a subscript from the current script. The method requires the `script` argument and one argument payload object. If you need to pass multiple values, group them inside that payload.
- Shell.FileExists: `Shell.FileExists filePath` - Check if a file exists.
- Shell.FileSize: `Shell.FileSize file` - Get file size.
- Shell.FolderExists: `Shell.FolderExists folderPath` - Check if the folder exists.
- Shell.GetDirectoryFileDetails: `Shell.GetDirectoryFileDetails path` - Returns a list of files and details of a directory.
- Shell.GetDirectoryFolderDetails: `Shell.GetDirectoryFolderDetails folderPath` - Returns the details of a directory.
- Shell.GetFileDetails: `Shell.GetFileDetails path` - Get file details.
- Shell.GetFileList: `Shell.GetFileList folderPath recurse [checkType]` - Get list of files in a directory.
- Shell.GetFileNames: `Shell.GetFileNames folderPath` - Returns a list of file names in a folder. The result includes the file name and extension, but not the path.
- Shell.GetFiles: `Shell.GetFiles directoryPath` - Returns a list of files along with their details in a specified directory.
- Shell.GetFolderList: `Shell.GetFolderList folderPath recurse` - Get list of folders in a directory.
- Shell.GetFolders: `Shell.GetFolders directoryPath [subfolderCheck]` - Get a list of directories and their details in a specified directory.
- Shell.GetLongFileNames: `Shell.GetLongFileNames folderPath` - Returns list of file names in a folder. The result includes the fully qualified path and name.
- Shell.GetScriptArgument: `Shell.GetScriptArgument index` - Get argument passed into the subscript. Argument indexes run from 0 to n-1, where n is the number of values passed into the subscript. This method is used along with the `Shell.SetScriptResult` method.
- Shell.GetShortFileName: `Shell.GetShortFileName file` - Return the file name without the path and extension from a fully qualified file name.
- Shell.GetShortFileNames: `Shell.GetShortFileNames folderPath` - Returns a list of file names in a folder. The result does not contain an extension or path.
- Shell.GetTempFilePath: `Shell.GetTempFilePath ext` - Return a unique nonexistent file path.
- Shell.GetUsername: `Shell.GetUsername emptyString` - Get the current user id.
- Shell.ReadCSV: `Shell.ReadCSV filePath` - Read one or more CSV files and return as a RecordSet.
- Shell.ReadExcelSheet: `Shell.ReadExcelSheet filePath sheetName` - Read data from an Excel worksheet and return as a RecordSet.
- Shell.RenameFile: `Shell.RenameFile origPath newPath` - Rename a file.
- Shell.RenameFolder: `Shell.RenameFolder origPath newPath` - Rename a directory.
- Shell.Run: `Shell.Run cmd` - The method is similar to the Shell.Command method, but it does not wait for the operation to complete. It operates asynchronously.
- Shell.SetReadOnly: `Shell.SetReadOnly bool` - Sets the ReadOnly attribute of a file.
- Shell.SetScriptResult: `Shell.SetScriptResult object` - Set the result of a subscript. The argument is a single object or a collection of objects. This method is used along with the Shell.GetScriptArgument method.
- Shell.WhatIs: `Shell.WhatIs emptyString` - Displays a modal popup message with the data type of its (quoted) argument.

## SQLExport
Exports data to an ODBC or ADO data source.
- SQLExport.AdditionalParams: `SQLExport.AdditionalParams ← params` - Define extra database parameters.
- SQLExport.BlockSize: `SQLExport.BlockSize ← size` - Define how many records to process at one one. The default is 3000.
- SQLExport.DataSource: Name of an ODBC connection or a full database connection string for the operation.
- SQLExport.Execute: Exports the data according to the right argument and return a Result object with the export status and the process will not stop on SQL errors.
- SQLExport.ExportLayout: `SQLExport.ExportLayout ← itemObject` - Set a CAS SQL Export item to use as an export template. This property is optional, and is used to default all of the SQLExport object properties.
- SQLExport.InsertViaCommandObject: `SQLExport.InsertViaCommandObject ← true` - Use ADO CommandObject instead of (default) ADO RecordSet to insert into the database.
- SQLExport.KeyFields: `SQLExport ← keys` - Set key fields constructing a "where" clause when updating.
- SQLExport.Password: `SQLExport.Password ← pw` - Set logon credentials for an ODBC or ADO database.
- SQLExport.ProgressBar: `SQLExport.ProgressBar ← enable` - Set if the progress bar should be displayed. Defaults set to 0.
- SQLExport.Provider: `SQLExport.Provider ← name` - Name of the ADO Data Provider to use for the operation. You can find a list of available providers by opening the CAS SQL Export GUI properties.
- SQLExport.RecordSet: `SQLExport.RecordSet ← data` - Set the RecordSet object that contains the export data.
- SQLExport.Run: Exports the data according to the right argument. Process will stop on any SQL error.
- SQLExport.Table: `SQLExport.Table ← name` - Name of the table to create and append, or update.
- SQLExport.UserName: `SQLExport.UserName ← name` - Set logon credentials for an ODBC or ADO database.

## SQLImport
Imports from an ODBC or ADO data source.
- SQLImport.AdditionalParams: `SQLImport.AdditionalParams ← params` - Define extra database parameters.
- SQLImport.BlockSize: `SQLImport.BlockSize ← size` - Define how many records to process at one time. Default is 3000.
- SQLImport.CommandText: `SQLImport.CommandText ← sql` - SQL statement
- SQLImport.DataSource: `SQLImport.DataSource ← source` - Set existing ODBC connection or a full database connection string.
- SQLImport.Execute: `SQLImport.Execute ''` - Run *row-returning* commands that import data.
- SQLImport.ExecuteCommand: `SQLImport.ExecuteCommand sql` - Run SQL statement with no rows returned. CommandText property is ignored.
- SQLImport.GetCommandText: `SQLImport.GetCommandText ''` - Get Command Text set in the object properties.
- SQLImport.ImportLayout: `SQLImport.ImportLayout ← itemObject` - Optional ImportLayout property specifies a CAS SQL Import item. Import parameters may be specified in the CAS SQL Import item, by specifying properties directly in the script, or by some combination two.
- SQLImport.NullFillValues: `SQLImport.NullFillValues ← value` - Text value that replaces any null database values.
- SQLImport.Password: `SQLImport.Password ← pw` - Database password.
- SQLImport.Provider: `SQLImport.Provider ← provider` - Name of ADO Data Provider to use for importing.
- SQLImport.Timeout: `SQLImport.Timeout ← seconds` - Set query timeout. Default is 30 seconds.
- SQLImport.UserName: `SQLImport.UserName ← user` - Database username.
- SQLImport.UseTempFile: `SQLImport.UseTempFile ← flag` - Use temporary file for caching data during the import. Default is true.

## String
OBSOLETE: Use [CharString](#Content/Scripting/Objects/CharString/index).

## StringList
Represents a list of strings.
- StringList.Add: `StringList.Add text` - Add one or more items in-place to the list. Strings with commas will be separated into individual items.
- StringList.AddString: `StringList.AddString text` - Adds one string in-place to the list. Text with commas will be preserved as a single item.
- StringList.AllIn: `StringList.AllIn list` - Check if all items in one list exist in the other.
- StringList.AppendEach: `StringList.AppendEach data` - Append a value to each item of the StringList. You can append using a CharString object, single item StringList, or a StringList with the same value count as the original StringList.
- StringList.Cat: `StringList.Cat list` - Concatenate two lists together.
- StringList.CatEach: `StringList.CatEach data` - Concatenate to each value of the StringList.
- StringList.Count: `StringList.Count emptyString` - Number of items in list.
- StringList.Drop: `StringList.Drop count` - Drop item from the list.
- StringList.Exists: `StringList.Exists text` - Check if text exists in the list. Test is case-sensitive.
- StringList.IndexOf: `StringList.IndexOf text` - Returns the index of a item inside a StringList. If the item does not exist, the value equals the count of the StringList. The index starts at zero.
- StringList.InList: `StringList.InList text` - True if a string exists as an item in the list.
- StringList.InsertAt: `StringList.InsertAt text location` - Insert string at a specific location.
- StringList.Intersection: `StringList.Intersection list` - Result contains only items that exist in both lists.
- StringList.Item: `StringList.Item index` - Get value at specific location.
- StringList.NoneIn: `StringList.NoneIn list` - Check if none of the items in one list exist in the other.
- StringList.PrependEach: `StringList.PrependEach data` - Prepend a value to each item of the StringList. You can prepend using a CharString object, single item StringList, or a StringList with the same value count as the original StringList.
- StringList.QuoteEach: `StringList.QuoteEach emptyString` - Add a double-quote character to the beginning and end of each item in the list.
- StringList.RegexSearch: `StringList.RegexSearch regex` - Return a list of items that contain the search pattern.
- StringList.Remove: `StringList.Remove text` - Remove, in-place, matching items from the StringList.
- StringList.RemoveDupes: `StringList.RemoveDupes emptyString` - Removes duplicate items from the list.
- StringList.Replicate: `StringList.Replicate count` - Return new list with each item replicated by a specific number of times.
- StringList.SaveAs: `StringList.SaveAs filePath overWrite wizProg` - Save list items to UTF-8 text file. Each item will be on its own line.
- StringList.SetItem: `StringList.SetItem index text` - Replace an item within the StringList collection.
- StringList.Show: `StringList.Show emptyString` - Display object in a modal form.
- StringList.SomeIn: `StringList.SomeIn list` - Check if some of the items in one list exist in the other.
- StringList.Sort: `StringList.Sort emptyString` - Sorts list items in alphabetical order.
- StringList.Take: `StringList.Take count` - Get a list with the first # number of items.
- StringList.ToCollection: `StringList.ToString emptyString` - Return a Collection of CharStrings.
- StringList.ToField: `StringList.ToField emptyString` - Convert StringList to a Field object.
- StringList.ToLower: `StringList.ToLower emptyString` - Lowercase all items in the list.
- StringList.ToNumericList: `StringList.ToString emptyString` - Returns an equivalent NumericList.
- StringList.ToString: `StringList.ToString sep` - Returns list items as a comma-separated string.
- StringList.ToUpper: `StringList.ToUpper emptyString` - Uppercase all items in the list.
- StringList.Union: `StringList.Union list` - Return a list with items from a second list that did not exist in the original list.
- StringList.Unique: `StringList.Unique emptyString` - Return list with only unique items.
- StringList.Without: `StringList.Without list` - Exclude all items in list that appear in the second list.
- StringList.WithSubString: `StringList.WithSubString text` - Return a list of items that contain specific text.

## SystemInfo
Return information about the current user and process.
- SystemInfo.AvailablePhysicalMemory: `result ← SystemInfo.AvailablePhysicalMemory` - Get available physical memory.
- SystemInfo.AvailableVirtualMemory: `result ← SystemInfo.AvailableVirtualMemory` - Get available virtual memory.
- SystemInfo.ComputerName: `result ← SystemInfo.ComputerName` - Get current system name.
- SystemInfo.GetEnvironmentVariable: `SystemInfo.GetEnvironmentVariable varName` - Get environment variable by name.
- SystemInfo.GetEnvironmentVariables: `SystemInfo.GetEnvironmentVariables emptyString` - Get all available environment variables for the current user and process.
- SystemInfo.OSVersion: `result ← SystemInfo.OSVersion` - Get operating system build id.
- SystemInfo.ProcessMemory: `result ← SystemInfo.ProcessMemory` - Get memory consumed by the current process.
- SystemInfo.TotalPhysicalMemory: `result ← SystemInfo.TotalPhysicalMemory` - Get total physical memory.
- SystemInfo.TotalVirtualMemory: `result ← SystemInfo.TotalVirtualMemory` - Get total virtual memory.
- SystemInfo.UserName: `result ← SystemInfo.UserName` - Get current user account name.

## TenTenDataQuery
- TenTenDataQuery.BlockSize: A Numeric property that defiens how many records to process at one one. The default is 3000.
- TenTenDataQuery.Execute: Perform a 1010data.com query. The result will be a RecordSet object containing all rows and fields in the query. All data in the RecordSet will be text.
- TenTenDataQuery.NullValue: Value to replace nulls in numeric fields. Default is 0.
- TenTenDataQuery.Password: Outgoing SMTP server password. Required if the LogonRequired property is set to 1.
- TenTenDataQuery.Query: Query to be performed on the data.
- TenTenDataQuery.TableName: Table to query on.
- TenTenDataQuery.UserName: The UserName CharString property is used to set logon credentials for an ODBC or ADO database.

## TextFile
Creates a new or manipulates a simple text file.
- TextFile.AddLine: Append a line to a text file.
- TextFile.AddLines: Append one or more lines to a text file. Right argument is a StringList object. Result is a Numeric object with written line count.
- TextFile.AddLogInfo: `TextFile.AddLogInfo LogData` - Write message or object value to log.
- TextFile.Read2: Returns a StringList object with an Item for each line of text.
- TextFile.SetLogFormat: `TextFile.SetLogFormat LogFormatType` - Sets log text format.

## Time
- Time.Format: The Format method returns a CharString with the time formatted according to the argument.
- Time.GetHour: Extracts the hour from a Time object, and returns a Number object.
- Time.GetMinute: Extracts the minute from a Time object, and returns a Number object.
- Time.GetSecond: Extracts the second from a Time object, and returns a Number object.
- Time.ToString: Returns a CharString representation of the time.

## TimeStamp
Store a Time.
- TimeStamp.Format: The Format method takes a CAS format string and returns a String Object object. For example:
- TimeStamp.GetHour: Extracts the hour from a Time object, and returns a Number object.
- TimeStamp.GetMinute: Extracts the minute from a Time object, and returns a Number object.
- TimeStamp.GetSecond: Extracts the second from a Time object, and returns a Number object.
- TimeStamp.NewUTC: `TimeStamp.NewUTC emptyString` - Returns TimeStamp with UTC time.
- TimeStamp.ToString: The ToString method returns a CharString object and is equivalent to using the Format method

## Wizard
Presents a multi-page dialog box, with forward and back buttons, that guides the user through a complex task.
- Wizard.Caption: `Wizard.Caption ← text` - Defines the text that appears in the title bar of the Wizard window.
- Wizard.End: `Wizard.End emptyString` - The (required) End method closes the Wizard.
- Wizard.LastPage: `Wizard.LastPage action` - The method is used to indicate that the following page will be the last page of the wizard. It argument controls the actions and captions of the Back, Next and Cancel buttons.
- Wizard.Maximized: `Wizard.Maximized ← bool` - The property specifies whether or not the Wizard is initially maximized when presented to the user.
- Wizard.NewPage: **Deprecated**
- Wizard.RunPage: **Deprecated**
- Wizard.ShowFile: `Wizard.ShowFile path` - The file will be opened in a non-modal way using the default application for the file extension.
- Wizard.Size: `Wizard.Size ← height width` - Set the size of the Wizard in pixels.
- Wizard.Sizeable: `Wizard.Sizeable ← bool` - Specifies whether or not the Wizard is resizable by the user.
- Wizard.Start: `Wizard.Start emptyString` - The Start method launches the Wizard and presents it to the user.
- Wizard.Subtitle: `Wizard.Subtitle ← subtitle` - Subtitle property is used to set the subtitle of the Wizard.
- Wizard.Title: `Wizard.Title ← title` - Title property is used to set the Title of the Wizard.

## WizDueDiligence
Displays a record for viewing and editing.
- WizDueDiligence.Active: 
- WizDueDiligence.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizDueDiligence.Confirm: 
- WizDueDiligence.GetFieldList: 
- WizDueDiligence.KeyValue: 
- WizDueDiligence.Layout: This property defines the CAS Data List.
- WizDueDiligence.PreCalculate: Boolean property for pre-calculating calculated fields.
- WizDueDiligence.ReadOnly: A Boolean property. Makes the relevant object read-only.
- WizDueDiligence.Record: 
- WizDueDiligence.ResultRecord: 
- WizDueDiligence.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizDueDiligence.ShowAttachments: 
- WizDueDiligence.Subtitle: The Title Property Specifies the title of a Wizard page. The Subtitle property specifies the Subtitle of a Wizard Page. The Title will appear in bold and larger font than the Subtitle.
- WizDueDiligence.Table: 
- WizDueDiligence.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...

## WizEditNewRecord
Object description
- WizEditNewRecord.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizEditNewRecord.AddMenu: 
- WizEditNewRecord.AddMenuItem: 
- WizEditNewRecord.AddMenuSeparator: 
- WizEditNewRecord.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)

## WizEditRecord
Object description
- WizEditRecord.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizEditRecord.AddMenu: 
- WizEditRecord.AddMenuItem: 
- WizEditRecord.AddMenuSeparator: 
- WizEditRecord.Fields: The Fields property specifies the fields to be selected. It may be specified directly, or appended to via the AddFields method.
- WizEditRecord.Layout: This property defines the CAS Data List.
- WizEditRecord.Record: 
- WizEditRecord.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)

## WizEditRecords
Displays records in a RecordSet object for viewing and editing.
- WizEditRecords.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizEditRecords.AddMenu: 
- WizEditRecords.AddMenuItem: 
- WizEditRecords.AddMenuSeparator: 
- WizEditRecords.AllowInsertDelete: 
- WizEditRecords.Fields: The Fields property specifies the fields to be selected. It may be specified directly, or appended to via the AddFields method.
- WizEditRecords.GetCurCol: Returns the current column number.
- WizEditRecords.GetCurRow: Returns the current row number with respect to the original (unsorted) record set.
- WizEditRecords.GetTopLeftCell: Returns a 2 item NumericList object with the row and column of the top left most displayed cell.
- WizEditRecords.LockedFields: 
- WizEditRecords.RecordSet: The RecordSet property specifies a RecordSet object.
- WizEditRecords.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizEditRecords.SelStatement: 
- WizEditRecords.SetTopLeftCell: Takes a 2 item NumericList object with the row and column of the top left most displayed cell.
- WizEditRecords.UpdateRecordSet: Updates the object assinged to the RecordSet property with changes made in the grid interface.

## WizGatherPricingInfo
Object description
- WizGatherPricingInfo.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizGatherPricingInfo.AddMenu: 
- WizGatherPricingInfo.AddMenuItem: 
- WizGatherPricingInfo.AddMenuSeparator: 
- WizGatherPricingInfo.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)

## WizGetInputs
Gathers user input.
- WizGetInputs.Active: 
- WizGetInputs.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizGetInputs.AddInput: field types include Edit, EditBox, CheckBox, RadioButton, DatePicker, Blank Combo, FileName, and DropCombo. The second argument of the AddInput method defines the User Property associated with the input field.
- WizGetInputs.AddMenu: 
- WizGetInputs.AddMenuItem: 
- WizGetInputs.AddMenuSeparator: 
- WizGetInputs.Get: When applied to a WizGetInputs object, the Get method takes the name of a user defined field as its argument, and returns the current value (as an object) of the specified field.
- WizGetInputs.GetInputValue: `WizGetInputs.GetInputValue inputName` - Get input object value as Numeric, CharString or Boolean object. Method takes a CharString right argument with the name of the object.
- WizGetInputs.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizGetInputs.Set: When applied to a WizGetInputs object, this method updates the appropriate field on the Wizard. The Set method takes two arguments. First is the name of the object and the second is the value.
- WizGetInputs.Subtitle: The Title Property Specifies the title of a Wizard page. The Subtitle property specifies the Subtitle of a Wizard Page. The Title will appear in bold and larger font than the Subtitle.
- WizGetInputs.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...

## WizInfo
A short description of the Object goes here.
- WizInfo.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizInfo.AddInfo: The AddInfo method defines the text that will appear in a WizInfo box. It will add text to the next line of the info box.
- WizInfo.AddMenu: 
- WizInfo.AddMenuItem: 
- WizInfo.Info: The Info Property defines the text that will appear in a WizInfo box.
- WizInfo.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)

## WizPage
The object from which all Wizard pages derive.
- WizPage.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizPage.AddMenu: 
- WizPage.AddMenuItem: 
- WizPage.AddMenuSeparator: 
- WizPage.NoBack: Disable the Wizard page back button.
- WizPage.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizPage.Subtitle: The Title Property Specifies the title of a Wizard page. The Subtitle property specifies the Subtitle of a Wizard Page. The Title will appear in bold and larger font than the Subtitle.
- WizPage.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...

## WizPickFields
Object description
- WizPickFields.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizPickFields.AddMenu: 
- WizPickFields.AddMenuItem: 
- WizPickFields.AddMenuSeparator: 
- WizPickFields.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)

## WizPooling
Facilitates pooling of collateral for mortgage-backed securities.
- WizPooling.AddConstraint: The AddConstraint method takes a Partition Summary item as its argument. The Partition Summary acts to constrain the combination of collateral that may appear in a single pool.
- WizPooling.AddMenu: 
- WizPooling.AddMenuItem: 
- WizPooling.AddMenuSeparator: 
- WizPooling.AddReport: Adds functionality via a subscript to the popup menu of the pooling screen.
- WizPooling.AddSplitBy: Adds a menu item to the popup menu in the wizard pooling screen for pre-defined pooling on a particular field.
- WizPooling.AllowCombineInitialPools: This property specifies whether or not the user may combine collateral from different initial pools. It may be assigned a 0 or 1, and defaults to 0.
- WizPooling.BalanceField: Specifies the name of the field that contains the loan balance.
- WizPooling.ColStats: The ColsStats property specifies a Column Statistics item from a CAS file or RecordSet.
- WizPooling.FieldList: Specifies a list of fields used for viewing loan-level detail information.
- WizPooling.InitPooling: Specifies a list of fields for initial pooling.
- WizPooling.InitPoolingField: Specifies the name of the field to contain the initial pooling.
- WizPooling.NamedPools: 
- WizPooling.PoolingField: Specifies the name of the field that contains the current pooling.
- WizPooling.RecordSet: The RecordSet property specifies a RecordSet object.

## WizProgress
Provides an intermediate page that gives feedback to the user for potentially lengthy processes.
- WizProgress.AddMenu: 
- WizProgress.AddMenuItem: 
- WizProgress.AddMenuSeparator: 
- WizProgress.AddMessage: `WuzProgress.AddMessage message` - Add text message the status box.
- WizProgress.End: The End method closes the Wizard
- WizProgress.GetMessages: `WizProgress.GetMessages emptyString` - Return current text.
- WizProgress.Image: `WizProgress.Image ← imageName` - Set an animated image below the message window. This property can only be set ***before*** WizProgress.Run is executed.
- WizProgress.Messages: `WizProgress.Messages show` - The Messages property specifies whether or not messages are displayed. It defaults to 1.
- WizProgress.Run: The Run method displays the page, and disables the Back, Next and Cancel buttons, but does not stop execution and wait for user input, the way a regular wizard page does. The script continues to run.
- WizProgress.SetImage: `WizProgress.SetImage imageName` - Set an animated image below the message window. This method can only be used after WizProgress.Run is already executed.
- WizProgress.Subtitle: The Title Property Specifies the title of a Wizard page. The Subtitle property specifies the Subtitle of a Wizard Page. The Title will appear in bold and larger font than the Subtitle.
- WizProgress.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...
- WizProgress.Wait: `WizProgress.Wait emptyString` - Prevent WizProgress from automatically advancing to the next Wizard page.

## WizQuery
Present a wizard with two radio buttons.
- WizQuery.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizQuery.AddMenu: 
- WizQuery.AddMenuItem: 
- WizQuery.AddMenuSeparator: 
- WizQuery.NoCaption: `WizQuery.NoCaption ← text` - Specifies caption of the No button, which defaults to "No".
- WizQuery.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizQuery.Subtitle: The Subtitle property specifies the Subtitle of a Wizard Page.
- WizQuery.Title: The Title Property Specifies the title of a Wizard page. Property will appear in bold and larger font than the Subtitle.
- WizQuery.YesCaption: `WizQuery.YesCaption ← text` - Specifies caption of the Yes button, which defaults to "Yes".

## WizSelectFields
Provides for multiple ordered selection of field names.
- WizSelectFields.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizSelectFields.AddMenu: 
- WizSelectFields.AddMenuItem: 
- WizSelectFields.AddMenuSeparator: 
- WizSelectFields.GetSelectedFields: Returns a StringList object of the selected fields.
- WizSelectFields.RecordSet: The RecordSet property specifies a RecordSet object.
- WizSelectFields.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizSelectFields.SetSelectedFields: Specifies a fields to pre-select. The argument is a StringList.
- WizSelectFields.Subtitle: The Title Property Specifies the title of a Wizard page. The Subtitle property specifies the Subtitle of a Wizard Page. The Title will appear in bold and larger font than the Subtitle.
- WizSelectFields.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...

## WizSelectFile
Displays a wizard page for selecting a file.
- WizSelectFile.Active: 
- WizSelectFile.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizSelectFile.AddMenu: 
- WizSelectFile.AddMenuItem: 
- WizSelectFile.AddMenuSeparator: 
- WizSelectFile.ErrorOnEmpty: Boolean property. If set to 1, it will present an error message when no folder is selected. User cannot go to the next page until a value is present.
- WizSelectFile.FileName: Complete path to destination file.
- WizSelectFile.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizSelectFile.Subtitle: The Title Property Specifies the title of a Wizard page. The Subtitle property specifies the Subtitle of a Wizard Page. The Title will appear in bold and larger font than the Subtitle.
- WizSelectFile.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...

## WizSelectFolder
Allows the user to browse the operating system for a folder.
- WizSelectFolder.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizSelectFolder.AddMenu: 
- WizSelectFolder.AddMenuItem: 
- WizSelectFolder.AddMenuSeparator: 
- WizSelectFolder.ErrorOnEmpty: `WizSelectFolder.ErrorOnEmpty←Boolean.New 1` - Boolean property. If set to 1, it will present an error message when no folder is selected. User cannot go to the next page until a value is present.
- WizSelectFolder.FolderName: A CharString object for setting or reporting the selected folder.
- WizSelectFolder.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizSelectFolder.StartIn: Specifies the path under which a folder should be selected.

## WizSelectRecord
Object description
- WizSelectRecord.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizSelectRecord.AddMenu: 
- WizSelectRecord.AddMenuItem: 
- WizSelectRecord.AddMenuSeparator: 
- WizSelectRecord.Fields: The Fields property specifies the fields to be selected. It may be specified directly, or appended to via the AddFields method.
- WizSelectRecord.KeyValue: 
- WizSelectRecord.Record: 
- WizSelectRecord.RecordSet: The RecordSet property specifies a RecordSet object.
- WizSelectRecord.RowNumber: 
- WizSelectRecord.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)

## WizSelectRecords
Provides selection of one or more records from a record set.
- WizSelectRecords.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizSelectRecords.AddMenu: 
- WizSelectRecords.AddMenuItem: 
- WizSelectRecords.AddMenuSeparator: 
- WizSelectRecords.Fields: The Fields property specifies the fields to be selected. It may be specified directly, or appended to via the AddFields method.
- WizSelectRecords.GetCurCol: Returns the current column number.
- WizSelectRecords.GetCurRow: Returns the current row number with respect to the original (unsorted) record set.
- WizSelectRecords.GetSelItems: Returns a Field object corresponding to the RecordSet property flagging the selected rows.
- WizSelectRecords.RecordSet: The RecordSet property specifies a RecordSet object.
- WizSelectRecords.RowNumbers: 
- WizSelectRecords.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizSelectRecords.SelectCount: 
- WizSelectRecords.SelRecords: 
- WizSelectRecords.SetSelItems: Sets the selected rows. The argument is a Field object that corresponds to the RecordSet property.

## WizShowReport
Displays a report in a Wizard object.
- WizShowReport.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizShowReport.AddMenu: 
- WizShowReport.AddMenuItem: 
- WizShowReport.AddMenuSeparator: 
- WizShowReport.FileName: Complete path to destination file.
- WizShowReport.Report: 
- WizShowReport.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizShowReport.SaveOnNext: A Boolean property. If set to 1, an attempt is made to save the file when the user clicks Next in the wizard. This only works for appropriate file types.

## WizSpecifyFieldsAndRanges
Provides for multiple, ordered, field selection, with additional range information.
- WizSpecifyFieldsAndRanges.AddMenu: 
- WizSpecifyFieldsAndRanges.AddMenuItem: 
- WizSpecifyFieldsAndRanges.AddMenuSeparator: 
- WizSpecifyFieldsAndRanges.Boundaries: 
- WizSpecifyFieldsAndRanges.Execute: The Execute method returns a RecordSet object.
- WizSpecifyFieldsAndRanges.FieldNames: 
- WizSpecifyFieldsAndRanges.Increments: 
- WizSpecifyFieldsAndRanges.Ranges: 
- WizSpecifyFieldsAndRanges.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)

## WizStop
Displays a message and prevents the user from proceeding in the wizard.
- WizStop.Active: 
- WizStop.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizStop.AddMenu: 
- WizStop.AddMenuItem: 
- WizStop.AddMenuSeparator: 
- WizStop.Info: The Info Property defines the text that will appear in a WizInfo box.
- WizStop.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)
- WizStop.ShowWarningOnCancel: Boolean property that specifies if a warning message is displayed when the user presses Cancel.
- WizStop.Subtitle: The Title Property Specifies the title of a Wizard page. The Subtitle property specifies the Subtitle of a Wizard Page. The Title will appear in bold and larger font than the Subtitle.
- WizStop.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...

## WizTextBox
Displays a text box for length text data entry.
- WizTextBox.Active: 
- WizTextBox.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizTextBox.AddMenu: 
- WizTextBox.AddMenuItem: 
- WizTextBox.AddMenuSeparator: 
- WizTextBox.MaxLength: `WizTextBox.MaxLength ← size` - Set maximum number of characters accepted.
- WizTextBox.Run: 
- WizTextBox.SubTitle: The Title Property Specifies the title of a Wizard page. The Subtitle property specifies the Subtitle of a Wizard Page. The Title will appear in bold and larger font than the Subtitle.
- WizTextBox.Text: `WizTextBox.Text ← text` - Set text value.
- WizTextBox.Title: The Title property populates the values in the document. (When viewing in MS word, see File/Properties). In addition, the Title property is used to as a form caption when previewing the document with the Show method,...

## WizWebBrowser
Displays web pages or documents in Internet Explorer..
- WizWebBrowser.AddFeatureButton: TheAddFeatureButton method allows you to add up to three custom buttons on a wizard page. Attached to each custom button is a script, which is executed when the button is pressed.
- WizWebBrowser.AddMenu: 
- WizWebBrowser.AddMenuItem: 
- WizWebBrowser.AddMenuSeparator: 
- WizWebBrowser.FileName: Complete path to destination file.
- WizWebBrowser.Run: The Run method is similar to the Command method, but it does not wait for the operation to complete. It operates asynchronously. (The Run method uses the Windows Scripting Host Run method.)

## WordFile
Provides access to text in a Microsoft Word document.
- WordFile.Close: This method closes the file.
- WordFile.GetRTFParagraph: The GetRTFParagraph method takes the name of a bookmark as its argument and returns an RTFParagraph object containing the bookmarked text from the Word document.
- WordFile.GetString: The GetString method takes the name of a bookmark as its argument and returns a String object containing the bookmarked text from the Word document.
- WordFile.MakeVisible: Makes the Word session file visible or invisible. To make visible:
- WordFile.PutString: The PutString method takes a bookmark and a string value and places the string into the document at the bookmark.
- WordFile.Save: The Save method saves the file to its current location.
- WordFile.SaveAs: This method saves the file under a new name.

## XMLImport
XML Document Import.
- XMLImport.Execute: Start the ULDD XML Import process. The result is a RecordSet object with the new data.
- XMLImport.FileName: Valid CharString object containing the filepath of a XML document.
- XMLImport.ImportDirectory: A Boolean object property that defines if all files in the directory should be imported.
- XMLImport.ImportLayout: The ImportLayout property specifies the CAS XML Import item to be utilized by the XMLImport object.
