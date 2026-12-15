# AddConstraint

The AddConstraint method takes a Partition Summary item as its argument. The Partition Summary acts to constrain the combination of collateral that may appear in a single pool. For example, if loans in California may not be combined with loans from Texas, then the 2-row partition summary:

STATE in 'TX'

STATE in 'CA'

will ensure it. Loans that fall under no partition may be combined in any manner. Multiple constraints may be added using the AddConstraint method.
