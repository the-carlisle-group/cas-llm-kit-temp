# GetPageSetupProp

Retrieve basic properties of a CAS Page Setup object. Method takes two arguments

pageSetupName: Is the name of an existing Page Setup object inside the CAS System folder.

propName: can be one of these: 'Company Name' 'Title' 'Subtitle' 'Preparer' 'Address' 'City State Zip' 'Phone' 'Fax' 'Email' 'Web Site'

Example:



RS ← CasSession.GetCurrentFile ''
