
# NameScrub

Takes a Name field and produces First Name, Last Name, Middle Name, and Suffix Fields.

The BaseFile is a CAS file/record set containing a list of names. It contains the following fields: NAME, FIRST_COUNT and LAST_COUNT.

TitleList, PrefixList, SuffixList and CorpList are optional. Each is a text string delimited by commas; e.g.

NS.TitleList ← 'MR,MRS,MS,MISS,DR'
The PrefixList property includes Last Name prefixes such as Van, Von, Saint, etc. The GetPrefix method will extract a list of prefixes from the BaseFile. This will allow the NameScrub object to recognize compound names.

The CorpList property is a list of Corporate Names. Any name that contains a Corporate Name (e.g. Inc., Trust, Properties, etc.) will be treated as a last name; all other names will be blank.

The WindowSize property is a positive integer used to determine what to do with indeterminate names. WindowSize represents the number of records immediately before and immediately after the indeterminate record. For example, if the majority of records within the window are First Name followed by Last Name, then the indeterminate record will fall into that category. If WindowSize is 0 it will be ignored.
